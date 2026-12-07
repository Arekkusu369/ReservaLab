import { Teacher } from './models.js';

export const teacherRepository = {
  byEmailWithPassword: (email: string) => Teacher.findOne({ email }).select('+passwordHash').lean(),
  byId: (id: string) => Teacher.findById(id).lean()
};
