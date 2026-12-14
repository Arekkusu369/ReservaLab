import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import * as c from './controllers.js';
import { authenticated } from './middleware.js';
import { config } from '../config.js';
import { ApplicationError } from '../domain/errors.js';

export function createRouter() {
  const router = Router();
  const allowedOrigins = [new URL(config.APP_ORIGIN).origin];
  if (config.NODE_ENV === 'development') allowedOrigins.push(`http://localhost:${config.PORT}`);
  // Al iniciar sesión todavía no hay token CSRF. El origen se revisa desde el primer POST.
  router.use((req, _res, next) => {
    if (!['GET', 'HEAD', 'OPTIONS'].includes(req.method)) {
      if (!allowedOrigins.includes(req.get('origin') ?? ''))
        return next(new ApplicationError('forbidden', 'Origen no permitido'));
      if (req.path !== '/auth/login' && (!req.session.csrf || req.get('x-csrf-token') !== req.session.csrf))
        return next(new ApplicationError('forbidden', 'Token CSRF inválido'));
    }
    next();
  });
  const loginLimit = rateLimit({
    windowMs: 15 * 60000, limit: 20,
    standardHeaders: 'draft-7', legacyHeaders: false,
    message: { error: 'Demasiados intentos. Intenta más tarde.' }
  });
  router.post('/auth/login', loginLimit, c.login);
  router.use(authenticated);
  router.get('/auth/me', c.me);
  router.post('/auth/logout', c.logout);
  router.get('/rooms', c.listRooms);
  router.get('/reservations', c.myReservations);
  router.post('/reservations', c.createReservation);
  router.delete('/reservations/:id', c.cancelReservation);
  return router;
}
