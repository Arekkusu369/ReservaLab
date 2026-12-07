import { Room } from './models.js';

export const roomRepository = {
  all: () => Room.find().sort({ name: 1 }).lean(),
  get: (id: string) => Room.findById(id).lean()
};
