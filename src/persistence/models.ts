import mongoose, { Schema } from 'mongoose';
// Definiciones de almacenamiento e índices; no contienen reglas de casos de uso.

const teacherSchema = new Schema({
  name: { type: String, required: true }, email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true, select: false },
  role: { type: String, enum: ['teacher', 'student'], default: 'teacher', required: true },
  authorized: { type: Boolean, default: false, required: true }
}, { timestamps: true });
const roomSchema = new Schema({
  name: { type: String, required: true }, capacity: { type: Number, required: true },
  kind: { type: String, enum: ['Aula', 'Laboratorio'], required: true },
  slots: { type: [Number], required: true }
});
const reservationSchema = new Schema({
  teacher: { type: Schema.Types.ObjectId, ref: 'Teacher', required: true },
  room: { type: Schema.Types.ObjectId, ref: 'Room', required: true },
  date: { type: String, required: true }, slot: { type: Number, required: true },
  startsAt: { type: Date, required: true },
  status: { type: String, enum: ['active', 'cancelled'], default: 'active', required: true },
  cancelledAt: Date
}, { timestamps: true });
// Garantía atómica: las canceladas no ocupan el bloque.
reservationSchema.index({ room: 1, date: 1, slot: 1 }, {
  unique: true, partialFilterExpression: { status: 'active' }, name: 'one_active_reservation_per_slot'
});
reservationSchema.index({ teacher: 1, startsAt: -1 });
export const Teacher = mongoose.model('Teacher', teacherSchema, 'docentes');
export const Room = mongoose.model('Room', roomSchema, 'aulas');
export const Reservation = mongoose.model('Reservation', reservationSchema, 'reservas');
export async function initializeIndexes() {
  await Promise.all([Teacher.init(), Room.init(), Reservation.init()]);
}
