import { config } from '../config.js';
import { ApplicationError, OccupiedSlotError } from '../domain/errors.js';
import { validateAvailability, validateReservation, validateId } from '../domain/validation.js';
import { startOfSlot } from '../domain/time.js';
import { roomRepository } from '../persistence/rooms.js';
import { reservationRepository as repo } from '../persistence/reservations.js';

/** CU-01: coordina horarios y ocupación sin consultar modelos desde HTTP. */
export async function availability(input: unknown) {
  const { date, slot } = validateAvailability(input);
  const start = startOfSlot(date, slot);
  const [rooms, occupied] = await Promise.all([roomRepository.all(), repo.occupied(date, slot)]);
  const ids = new Set(occupied.map(r => String(r.room)));
  return rooms.map(room => ({
    ...room,
    available: room.slots.includes(slot) && !ids.has(String(room._id)) && start.toMillis() > Date.now()
  }));
}
/** CU-02: MongoDB garantiza la unicidad; la aplicación traduce el conflicto. */
export async function reserve(teacher: string, input: unknown) {
  const { room, date, slot } = validateReservation(input);
  const startsAt = startOfSlot(date, slot);
  if (startsAt.toMillis() <= Date.now()) throw new ApplicationError('invalid', 'El bloque debe estar en el futuro');
  const space = await roomRepository.get(room);
  if (!space) throw new ApplicationError('notFound', 'Espacio no encontrado');
  if (!space.slots.includes(slot)) throw new ApplicationError('invalid', 'El espacio no atiende en ese horario');
  try { return await repo.create({ teacher, room, date, slot, startsAt: startsAt.toJSDate() }); }
  catch (error) {
    if (error instanceof OccupiedSlotError)
      throw new ApplicationError('conflict', 'Este espacio ya está ocupado. Elige otro horario.');
    throw error;
  }
}
/** CU-03: listado propio y cancelación limitada por propiedad y anticipación. */
export async function myReservations(teacher: string) { return repo.mine(teacher); }
export async function cancel(teacher: string, id: string) {
  validateId(id);
  const reservation = await repo.get(id);
  if (!reservation) throw new ApplicationError('notFound', 'Reserva no encontrada');
  if (String(reservation.teacher) !== teacher)
    throw new ApplicationError('forbidden', 'Solo puedes cancelar tus propias reservas');
  if (reservation.status !== 'active') throw new ApplicationError('conflict', 'La reserva ya está cancelada');
  if (reservation.startsAt.getTime() - Date.now() <= config.CANCELLATION_NOTICE_HOURS * 3600000)
    throw new ApplicationError('conflict', 'Ya pasó el límite de cancelación de esta reserva');
  const result = await repo.cancel(id, teacher);
  if (!result) throw new ApplicationError('conflict', 'La reserva ya está cancelada');
  return result;
}
