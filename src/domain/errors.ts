/** Errores de aplicación; la presentación traduce sus categorías a HTTP. */
export type ErrorKind = 'invalid' | 'unauthenticated' | 'forbidden' | 'notFound' | 'conflict';
export class ApplicationError extends Error {
  constructor(public readonly kind: ErrorKind, message: string) { super(message); }
}
/** La persistencia oculta aquí el código 11000 específico de MongoDB. */
export class OccupiedSlotError extends Error {}
