export type ErrorKind = 'invalid' | 'unauthenticated' | 'forbidden' | 'notFound' | 'conflict';
export class ApplicationError extends Error {
  constructor(public readonly kind: ErrorKind, message: string) { super(message); }
}

export class OccupiedSlotError extends Error {}
