import { DateTime } from 'luxon';
import { ApplicationError } from './errors.js';

export const ZONE = 'America/Guayaquil';
export function startOfSlot(date: string, slot: number) {
  const start = DateTime.fromISO(`${date}T${String(slot).padStart(2, '0')}:00:00`, { zone: ZONE });
  if (!start.isValid || start.toISODate() !== date) throw new ApplicationError('invalid', 'Fecha inválida');
  return start;
}
