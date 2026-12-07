import type { Aula, Reserva, Sesion } from './types';

let csrf = ''; // Se conserva solo en memoria; la sesión usa una cookie HttpOnly.
export class ApiError extends Error {
  constructor(public status: number, message: string) { super(message); }
}
async function solicitar<T>(ruta: string, opciones: RequestInit = {}): Promise<T> {
  let respuesta: Response;
  try {
    respuesta = await fetch(`/api${ruta}`, {
      ...opciones,
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': csrf }
    });
  } catch { throw new Error('No se pudo conectar. Comprueba que npm run api esté ejecutándose.'); }
  if (respuesta.status === 204) return undefined as T;
  let datos;
  try { datos = await respuesta.json(); }
  catch { throw new Error('La API no respondió correctamente. Comprueba la terminal de npm run api.'); }
  if (!respuesta.ok) throw new ApiError(respuesta.status, datos.error ?? 'No se pudo completar la solicitud');
  return datos as T;
}
export async function iniciarSesion(email: string, password: string) {
  const datos = await solicitar<Sesion>('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) });
  csrf = datos.csrf;
  return datos.teacher;
}
export async function consultarSesion() {
  const datos = await solicitar<Sesion>('/auth/me');
  csrf = datos.csrf;
  return datos.teacher;
}
export async function cerrarSesion() {
  await solicitar<void>('/auth/logout', { method: 'POST' });
  csrf = '';
}
export function consultarAulas(fecha: string, hora: number) {
  return solicitar<{ rooms: Aula[] }>(`/rooms?${new URLSearchParams({ date: fecha, slot: String(hora) })}`);
}
export function reservarAula(aula: string, fecha: string, hora: number) {
  return solicitar('/reservations', { method: 'POST', body: JSON.stringify({ room: aula, date: fecha, slot: hora }) });
}
export function consultarReservas() { return solicitar<{ reservations: Reserva[] }>('/reservations'); }
export function cancelarReserva(id: string) { return solicitar(`/reservations/${id}`, { method: 'DELETE' }); }
