import express from 'express';
import session from 'express-session';
import MongoStore from 'connect-mongo';
import helmet from 'helmet';
import path from 'node:path';
import { config } from './config.js';
import { createRouter } from './presentation/routes.js';
import { errorHandler } from './presentation/errors.js';
import { ApplicationError } from './domain/errors.js';

export function createApp(store?: session.Store) {
  const app = express();
  app.disable('x-powered-by');
  app.use(helmet());
  app.use(express.json({ limit: '10kb' }));
  app.use(session({
    name: 'reservalab.sid', secret: config.SESSION_SECRET, resave: false, saveUninitialized: false,
    store: store ?? MongoStore.create({ mongoUrl: config.MONGODB_URI, ttl: 8 * 3600 }),
    cookie: { httpOnly: true, sameSite: 'lax', secure: config.NODE_ENV === 'production', maxAge: 8 * 3600000 }
  }));
  app.get(['/api/health', '/health'], (_req, res) => res.json({ status: 'ok' }));
  app.get('/openapi.yaml', (_req, res) => {
    res.type('application/yaml').sendFile(path.resolve('docs/openapi.yaml'));
  });
  app.use('/api', createRouter());
  app.use('/api', (_req, _res, next) => next(new ApplicationError('notFound', 'Endpoint no encontrado')));
  app.use(express.static(path.resolve('frontend/dist')));
  app.use((_req, _res, next) => next(new ApplicationError('notFound', 'Recurso no encontrado')));
  app.use(errorHandler);
  return app;
}
