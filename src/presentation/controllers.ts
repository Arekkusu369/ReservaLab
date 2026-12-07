import type { RequestHandler } from 'express';
import { randomBytes } from 'node:crypto';
import { authenticate } from '../application/auth.js';
import * as reservations from '../application/reservations.js';

export const handle = (fn: RequestHandler): RequestHandler => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};
export const login = handle(async (req, res) => {
  const teacher = await authenticate(req.body);
  await new Promise<void>((resolve, reject) => req.session.regenerate(error => error ? reject(error) : resolve()));
  req.session.teacherId = teacher.id;
  req.session.csrf = randomBytes(32).toString('hex');
  res.json({ teacher: { name: teacher.name, email: teacher.email }, csrf: req.session.csrf });
});
export const me = handle(async (req, res) => {
  res.json({ teacher: { name: res.locals.teacher.name, email: res.locals.teacher.email }, csrf: req.session.csrf });
});
export const logout = handle(async (req, res) => {
  await new Promise<void>((resolve, reject) => req.session.destroy(error => error ? reject(error) : resolve()));
  res.clearCookie('reservalab.sid', { path: '/' }).status(204).end();
});
export const listRooms = handle(async (req, res) => {
  res.json({ rooms: await reservations.availability(req.query) });
});
export const createReservation = handle(async (req, res) => {
  res.status(201).json({ reservation: await reservations.reserve(req.session.teacherId!, req.body) });
});
export const myReservations = handle(async (req, res) => {
  res.json({ reservations: await reservations.myReservations(req.session.teacherId!) });
});
export const cancelReservation = handle(async (req, res) => {
  res.json({ reservation: await reservations.cancel(req.session.teacherId!, String(req.params.id)) });
});
