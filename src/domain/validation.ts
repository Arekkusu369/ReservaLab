import { ApplicationError } from './errors.js';

function object(input: unknown): Record<string, unknown> {
  if (!input || typeof input !== 'object' || Array.isArray(input))
    throw new ApplicationError('invalid', 'Envía los datos de la solicitud');
  return input as Record<string, unknown>;
}
export function validateId(input: unknown): string {
  if (typeof input !== 'string' || !/^[a-f\d]{24}$/i.test(input))
    throw new ApplicationError('invalid', 'Identificador inválido');
  return input;
}
function validateDate(input: unknown): string {
  if (typeof input !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(input))
    throw new ApplicationError('invalid', 'Selecciona una fecha válida');
  return input;
}
function validateHour(input: unknown): number {
  if (typeof input !== 'number' || !Number.isInteger(input) || input < 0 || input > 23)
    throw new ApplicationError('invalid', 'El horario debe ser una hora entera entre 0 y 23');
  return input;
}
export function validateAvailability(input: unknown) {
  const data = object(input);
  if (typeof data.slot !== 'string' || !/^\d{1,2}$/.test(data.slot))
    throw new ApplicationError('invalid', 'Selecciona un horario válido');
  return { date: validateDate(data.date), slot: validateHour(Number(data.slot)) };
}
export function validateReservation(input: unknown) {
  const data = object(input);
  if (Object.keys(data).some(key => !['room', 'date', 'slot'].includes(key)))
    throw new ApplicationError('invalid', 'Solo se permiten los campos room, date y slot');
  return { room: validateId(data.room), date: validateDate(data.date), slot: validateHour(data.slot) };
}
export function validateLogin(input: unknown) {
  const data = object(input);
  if (typeof data.email !== 'string' || data.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim()))
    throw new ApplicationError('invalid', 'Escribe un correo válido');
  if (typeof data.password !== 'string' || data.password.length < 1 || data.password.length > 128)
    throw new ApplicationError('invalid', 'Escribe la contraseña (máximo 128 caracteres)');
  return { email: data.email.trim().toLowerCase(), password: data.password };
}
