import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { config } from './config.js';
import { Teacher, Room, initializeIndexes } from './persistence/models.js';

export async function seed(password: string) {
  if (password.length < 12 || password.length > 128) throw new Error('DEMO_PASSWORD debe tener entre 12 y 128 caracteres');
  const passwordHash = await bcrypt.hash(password, 12);
  for (const [name, email] of [['Ana Torres', 'ana@reservalab.test'], ['Luis Mendoza', 'luis@reservalab.test']])
    await Teacher.updateOne({ email }, { $setOnInsert: { name, email, passwordHash, role: 'teacher', authorized: true } }, { upsert: true });
  for (const room of [
    { name: 'Aula 101', capacity: 35, kind: 'Aula' },
    { name: 'Aula 202', capacity: 45, kind: 'Aula' },
    { name: 'Laboratorio de informática', capacity: 24, kind: 'Laboratorio' },
    { name: 'Laboratorio de electrónica', capacity: 20, kind: 'Laboratorio' }
  ]) await Room.updateOne({ name: room.name }, { $setOnInsert: { ...room, slots: [8,9,10,11,12,13,14,15,16,17] } }, { upsert: true });
}
if (process.argv[1]?.match(/seed\.(ts|js)$/)) {
  try {
    await mongoose.connect(config.MONGODB_URI);
    await initializeIndexes();
    await seed(process.env.DEMO_PASSWORD ?? '');
    console.log('Datos preparados: ana@reservalab.test y luis@reservalab.test. Usa tu DEMO_PASSWORD. Las cuentas existentes no se modifican.');
  } catch (error) { console.error(error); process.exitCode = 1; }
  finally { await mongoose.disconnect(); }
}
