import { beforeAll, afterAll, beforeEach, describe, it, expect } from 'vitest';
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import session from 'express-session';
import request from 'supertest';
import bcrypt from 'bcryptjs';
import { DateTime } from 'luxon';
import { createApp } from '../src/app.js';
import { Teacher, Room, Reservation, initializeIndexes } from '../src/persistence/models.js';
import { seed } from '../src/seed.js';
import { config } from '../src/config.js';
import { startOfSlot } from '../src/domain/time.js';

let mongo: MongoMemoryServer;
let app: ReturnType<typeof createApp>;
const origin = 'http://localhost:3000';
const password = 'Demo-test-only-2026';
const date = DateTime.now().setZone('America/Guayaquil').plus({ days: 2 }).toISODate()!;
async function login(email = 'ana@reservalab.test') {
  const agent = request.agent(app);
  const response = await agent.post('/api/auth/login').set('Origin', origin).send({ email, password }).expect(200);
  return { agent, token: response.body.csrf };
}
beforeAll(async () => {
  mongo = await MongoMemoryServer.create();
  await mongoose.connect(mongo.getUri());
  await initializeIndexes();
  await seed(password);
});
afterAll(async () => { await mongoose.disconnect(); if (mongo) await mongo.stop(); });
beforeEach(async () => {
  app = createApp(new session.MemoryStore());
  await Reservation.deleteMany({});
});

describe('QA-02: MongoDB y flujo de reservas', () => {
  it('consulta, confirma, lista, cancela y libera un bloque', async () => {
    const { agent, token } = await login();
    const rooms = await agent.get(`/api/rooms?date=${date}&slot=8`).expect(200);
    const room = rooms.body.rooms[0]._id;
    expect(rooms.body.rooms[0].available).toBe(true);
    const created = await agent.post('/api/reservations').set('Origin', origin).set('X-CSRF-Token', token).send({ room, date, slot: 8 }).expect(201);
    expect(created.body.reservation.status).toBe('active');
    const occupied = await agent.get(`/api/rooms?date=${date}&slot=8`);
    expect(occupied.body.rooms.find((r: any) => r._id === room).available).toBe(false);
    const mine = await agent.get('/api/reservations').expect(200);
    expect(mine.body.reservations).toHaveLength(1);
    const cancelled = await agent.delete(`/api/reservations/${created.body.reservation._id}`).set('Origin', origin).set('X-CSRF-Token', token).expect(200);
    expect(cancelled.body.reservation.status).toBe('cancelled');
    expect((await Reservation.findById(created.body.reservation._id))!.status).toBe('cancelled');
    const free = await agent.get(`/api/rooms?date=${date}&slot=8`);
    expect(free.body.rooms.find((r: any) => r._id === room).available).toBe(true);
    await agent.post('/api/reservations').set('Origin', origin).set('X-CSRF-Token', token).send({ room, date, slot: 8 }).expect(201);
  });
  it('QA-02: 100 pares concurrentes confirman solo una reserva por bloque', async () => {
    const first = await login(), second = await login('luis@reservalab.test');
    const room = String((await Room.findOne())!._id);
    for (let intento = 0; intento < 100; intento++) {
      const fecha = DateTime.fromISO(date).plus({ days: intento }).toISODate();
      const responses = await Promise.all([first, second].map(({ agent, token }) =>
        agent.post('/api/reservations').set('Origin', origin).set('X-CSRF-Token', token)
          .send({ room, date: fecha, slot: 9 })));
      expect(responses.map(r => r.status).sort()).toEqual([201, 409]);
      expect(await Reservation.countDocuments({ room, date: fecha, slot: 9, status: 'active' })).toBe(1);
    }
    expect(await Reservation.countDocuments()).toBe(100);
    const indexes = await Reservation.collection.indexes();
    expect(indexes.find(i => i.name === 'one_active_reservation_per_slot')).toMatchObject({ unique: true, partialFilterExpression: { status: 'active' } });
  });
  it('valida fechas, bloques y fechas pasadas', async () => {
    const { agent, token } = await login();
    const room = String((await Room.findOne())!._id);
    for (const input of [{ date: '2027-02-30', slot: 8 }, { date, slot: 23 }, { date: '2020-01-01', slot: 8 }, { date, slot: 8.5 }])
      await agent.post('/api/reservations').set('Origin', origin).set('X-CSRF-Token', token).send({ room, ...input }).expect(400);
    expect(startOfSlot('2027-01-10', 8).toUTC().toISO()).toBe('2027-01-10T13:00:00.000Z');
  });
  it('aplica el plazo configurable de cancelación', async () => {
    const { agent, token } = await login();
    const room = String((await Room.findOne())!._id);
    const created = await agent.post('/api/reservations').set('Origin', origin).set('X-CSRF-Token', token).send({ room, date, slot: 8 }).expect(201);
    const previous = config.CANCELLATION_NOTICE_HOURS;
    try {
      config.CANCELLATION_NOTICE_HOURS = 1000;
      await agent.delete(`/api/reservations/${created.body.reservation._id}`).set('Origin', origin).set('X-CSRF-Token', token).expect(409);
    } finally { config.CANCELLATION_NOTICE_HOURS = previous; }
  });
});
describe('QA-03: autorización y sesión', () => {
  it('QA-03: rechaza 30 intentos anónimos sin crear reservas', async () => {
    const room = String((await Room.findOne())!._id);
    for (let intento = 0; intento < 30; intento++) {
      const response = await request(app).post('/api/reservations').set('Origin', origin).send({ room, date, slot: 8 });
      expect([401, 403]).toContain(response.status);
    }
    expect(await Reservation.countDocuments()).toBe(0);
  });
  it('rechaza anónimos, contraseñas incorrectas, estudiantes y docentes deshabilitados', async () => {
    await request(app).get('/api/rooms').expect(401);
    await request(app).post('/api/reservations').set('Origin', origin).send({}).expect(403);
    await request(app).post('/api/auth/login').set('Origin', origin).send({ email: 'ana@reservalab.test', password: 'incorrecta' }).expect(401);
    for (const role of ['student', 'teacher']) {
      const email = `${role}@reservalab.test`;
      await Teacher.create({ name: 'Sin permiso', email, role, authorized: role === 'student', passwordHash: await bcrypt.hash(password, 4) });
      await request(app).post('/api/auth/login').set('Origin', origin).send({ email, password }).expect(403);
    }
  });
  it('impide cancelar reservas ajenas y protege contra CSRF', async () => {
    const { agent, token } = await login();
    const other = await login('luis@reservalab.test');
    const room = String((await Room.findOne())!._id);
    await agent.post('/api/reservations').set('Origin', origin).send({ room, date, slot: 8 }).expect(403);
    await agent.post('/api/reservations').set('Origin', 'https://otro.test').set('X-CSRF-Token', token).send({ room, date, slot: 8 }).expect(403);
    const created = await agent.post('/api/reservations').set('Origin', origin).set('X-CSRF-Token', token).send({ room, date, slot: 8 }).expect(201);
    await other.agent.delete(`/api/reservations/${created.body.reservation._id}`).set('Origin', origin).set('X-CSRF-Token', other.token).expect(403);
    const loggedOut = await agent.post('/api/auth/logout').set('Origin', origin).set('X-CSRF-Token', token).expect(204);
    await agent.get('/api/reservations').expect(401);
  });
  it('revoca acceso si una cuenta deja de estar autorizada y usa cookie HttpOnly', async () => {
    const { agent } = await login();
    const result = await request(app).post('/api/auth/login').set('Origin', origin).send({ email: 'luis@reservalab.test', password }).expect(200);
    expect(result.headers['set-cookie'][0]).toContain('HttpOnly');
    expect(result.headers['set-cookie'][0]).toContain('SameSite=Lax');
    await Teacher.updateOne({ email: 'ana@reservalab.test' }, { authorized: false });
    try { await agent.get('/api/reservations').expect(403); }
    finally { await Teacher.updateOne({ email: 'ana@reservalab.test' }, { authorized: true }); }
  });
});

describe('Semana 5: éxito y errores de cada flujo principal', () => {
  it.each([
    `date=2027-02-30&slot=8`,
    `date=${date}&slot=24`,
    `date=${date}&slot=8.5`,
    `date=${date}`,
    'slot=8'
  ])('CU-01 rechaza consulta inválida: %s', async query => {
    const { agent } = await login();
    const response = await agent.get(`/api/rooms?${query}`).expect(400);
  });
  it('CU-01 marca el pasado y horarios no habilitados como no disponibles', async () => {
    const { agent } = await login();
    for (const query of ['date=2020-01-01&slot=8', `date=${date}&slot=23`]) {
      const response = await agent.get(`/api/rooms?${query}`).expect(200);
      expect(response.body.rooms).toHaveLength(4);
      expect(response.body.rooms.every((room: { available: boolean }) => !room.available)).toBe(true);
    }
  });
  it('CU-02 devuelve 400 para cuerpo inválido y 404 para espacio inexistente', async () => {
    const { agent, token } = await login();
    for (const [body, status] of [
      [{ room: 'invalido', date, slot: 8 }, 400],
      [{ room: '507f1f77bcf86cd799439099', date, slot: '8' }, 400],
      [{ room: '507f1f77bcf86cd799439099', date, slot: 8 }, 404]
    ] as const) {
      const response = await agent.post('/api/reservations').set('Origin', origin).set('X-CSRF-Token', token).send(body).expect(status);
    }
  });
  it('CU-02 rechaza campos ajenos al contrato sin guardar reservas', async () => {
    const { agent, token } = await login();
    const room = String((await Room.findOne())!._id);
    for (const extra of [{ teacher: room }, { status: 'cancelled' }, { customerName: 'Ana' }, { '': null }]) {
      await agent.post('/api/reservations').set('Origin', origin).set('X-CSRF-Token', token)
        .send({ room, date, slot: 8, ...extra }).expect(400);
    }
    expect(await Reservation.countDocuments()).toBe(0);
  });
  it('CU-03 no lista reservas ajenas y responde 400, 404 y 409 al cancelar', async () => {
    const first = await login(), second = await login('luis@reservalab.test');
    const room = String((await Room.findOne())!._id);
    const created = await first.agent.post('/api/reservations').set('Origin', origin).set('X-CSRF-Token', first.token).send({ room, date, slot: 8 }).expect(201);
    const own = await second.agent.get('/api/reservations').expect(200);
    expect(own.body.reservations).toEqual([]);
    for (const [id, status] of [['invalido', 400], ['507f1f77bcf86cd799439099', 404]] as const) {
      const response = await first.agent.delete(`/api/reservations/${id}`).set('Origin', origin).set('X-CSRF-Token', first.token).expect(status);
    }
    for (const status of [200, 409]) {
      const response = await first.agent.delete(`/api/reservations/${created.body.reservation._id}`).set('Origin', origin).set('X-CSRF-Token', first.token).expect(status);
    }
  });
  it('CU-04 recupera sesión sin exponer el hash y rechaza login malformado o sin sesión', async () => {
    const invalid = await request(app).post('/api/auth/login').set('Origin', origin).send({ email: 'no-es-correo' }).expect(400);
    const { agent } = await login();
    const me = await agent.get('/api/auth/me').expect(200);
    expect(me.body.teacher).toEqual({ name: 'Ana Torres', email: 'ana@reservalab.test' });
    expect(JSON.stringify(me.body)).not.toContain('passwordHash');
    const absent = await request(app).get('/api/auth/me').expect(401);
  });
  it('CU-04 limita intentos de login a 20 por IP y ventana', async () => {
    for (let i = 0; i < 20; i++)
      await request(app).post('/api/auth/login').set('Origin', origin).send({}).expect(400);
    const response = await request(app).post('/api/auth/login').set('Origin', origin).send({}).expect(429);
  });
  it('el límite JSON y los errores de sintaxis conservan respuestas JSON documentadas', async () => {
    const invalid = await request(app).post('/api/auth/login').set('Origin', origin).set('Content-Type', 'application/json').send('{').expect(400);
    const tooLarge = await request(app).post('/api/auth/login').set('Origin', origin).send({ payload: 'x'.repeat(11000) }).expect(413);
    const health = await request(app).get('/api/health').expect(200);
  });
  it('el seed repetido conserva cuentas, contraseña y reservas existentes', async () => {
    const { agent, token } = await login();
    const room = String((await Room.findOne())!._id);
    await agent.post('/api/reservations').set('Origin', origin).set('X-CSRF-Token', token).send({ room, date, slot: 8 }).expect(201);
    const teacher = await Teacher.findOne({ email: 'ana@reservalab.test' }).select('+passwordHash');
    await seed('Otra-demo-ficticia-2026');
    expect((await Teacher.findById(teacher!._id).select('+passwordHash'))!.passwordHash).toBe(teacher!.passwordHash);
    expect(await Room.countDocuments()).toBe(4);
    expect(await Reservation.countDocuments()).toBe(1);
  });
});
