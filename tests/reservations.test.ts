import { afterEach, expect, it, vi } from 'vitest';
import { reserve } from '../src/application/reservations.js';
import { OccupiedSlotError } from '../src/domain/errors.js';
import { reservationRepository } from '../src/persistence/reservations.js';
import { roomRepository } from '../src/persistence/rooms.js';
import { Reservation } from '../src/persistence/models.js';

afterEach(() => { vi.restoreAllMocks(); });

it('rechaza entradas inválidas antes de consultar aulas o guardar reservas', async () => {
  const get = vi.spyOn(roomRepository, 'get');
  const create = vi.spyOn(reservationRepository, 'create');
  const data = { room: '507f1f77bcf86cd799439011', date: '2030-01-10', slot: 8 };
  for (const input of [null, [], { ...data, '': 1 }, { ...data, date: '2030-02-30' }])
    await expect(reserve('docente', input)).rejects.toMatchObject({ kind: 'invalid' });
  expect(get).not.toHaveBeenCalled();
  expect(create).not.toHaveBeenCalled();
});

it('el repositorio traduce la clave duplicada y propaga otros fallos de MongoDB', async () => {
  const data = {
    teacher: '507f1f77bcf86cd799439022', room: '507f1f77bcf86cd799439011',
    date: '2030-01-10', slot: 8, startsAt: new Date('2030-01-10T13:00:00Z')
  };
  const other = new Error('Conexión interrumpida');
  vi.spyOn(Reservation, 'create').mockRejectedValueOnce({ code: 11000 }).mockRejectedValueOnce(other);
  await expect(reservationRepository.create(data)).rejects.toBeInstanceOf(OccupiedSlotError);
  await expect(reservationRepository.create(data)).rejects.toBe(other);
});
