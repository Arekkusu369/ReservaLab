import { Reservation } from './models.js';
import { OccupiedSlotError } from '../domain/errors.js';

export const reservationRepository = {
  occupied: (date: string, slot: number) => Reservation.find({ date, slot, status: 'active' }).select('room').lean(),
  async create(data: { teacher: string; room: string; date: string; slot: number; startsAt: Date }) {
    try { return await Reservation.create(data); }
    catch (error) {
      if ((error as { code?: number }).code === 11000) throw new OccupiedSlotError();
      throw error;
    }
  },
  mine: (teacher: string) => Reservation.find({ teacher }).populate('room', 'name kind').sort({ startsAt: -1 }).lean(),
  get: (id: string) => Reservation.findById(id).lean(),
  cancel: (id: string, teacher: string) => Reservation.findOneAndUpdate(
    { _id: id, teacher, status: 'active' },
    { $set: { status: 'cancelled', cancelledAt: new Date() } },
    { new: true }
  ).lean()
};
