import type { RequestHandler } from 'express';
import { currentTeacher } from '../application/auth.js';

declare module 'express-session' { interface SessionData { teacherId: string; csrf: string } }
export const authenticated: RequestHandler = async (req, res, next) => {
  try {
    res.locals.teacher = await currentTeacher(req.session.teacherId);
    next();
  } catch (error) { next(error); }
};
