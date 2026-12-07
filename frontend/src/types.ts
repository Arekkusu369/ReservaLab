export interface Docente { name: string; email: string }
export interface Sesion { teacher: Docente; csrf: string }
export interface Aula {
  _id: string;
  name: string;
  kind: 'Aula' | 'Laboratorio';
  capacity: number;
  slots: number[];
  available: boolean;
}
export interface Reserva {
  _id: string;
  room: { _id: string; name: string; kind: string } | null;
  date: string;
  slot: number;
  startsAt: string;
  status: 'active' | 'cancelled';
}
export type Avisar = (mensaje: string, error?: boolean) => void;
