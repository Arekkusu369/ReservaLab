import type { ErrorRequestHandler } from 'express';
import { ApplicationError } from '../domain/errors.js';

const statusByKind = { invalid: 400, unauthenticated: 401, forbidden: 403, notFound: 404, conflict: 409 };
export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  if (error instanceof ApplicationError) {
    res.status(statusByKind[error.kind]).json({ error: error.message });
    return;
  }
  if (error?.type === 'entity.too.large') {
    res.status(413).json({ error: 'El cuerpo de la solicitud supera 10 KB' });
    return;
  }
  if (error?.type === 'entity.parse.failed') {
    res.status(400).json({ error: 'JSON inválido' });
    return;
  }
  console.error(error);
  res.status(500).json({ error: 'Error interno. Inténtalo de nuevo.' });
};
