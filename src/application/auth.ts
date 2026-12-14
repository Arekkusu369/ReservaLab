import bcrypt from 'bcryptjs';
import { teacherRepository } from '../persistence/teachers.js';
import { ApplicationError } from '../domain/errors.js';
import { validateLogin } from '../domain/validation.js';

const dummyHash = bcrypt.hashSync('invalid-account-placeholder', 12);
function requireAuthorized(teacher: { role: string; authorized: boolean }) {
  if (teacher.role !== 'teacher' || !teacher.authorized)
    throw new ApplicationError('forbidden', 'Solo docentes autorizados');
}

export async function authenticate(input: unknown) {
  const { email, password } = validateLogin(input);
  const teacher = await teacherRepository.byEmailWithPassword(email);
  const valid = await bcrypt.compare(password, teacher?.passwordHash ?? dummyHash);
  if (!teacher || !valid) throw new ApplicationError('unauthenticated', 'Correo o contraseña incorrectos');
  requireAuthorized(teacher);
  return { id: String(teacher._id), name: teacher.name, email: teacher.email };
}

// Al docente le pueden retirar el permiso mientras tiene la sesión abierta.
export async function currentTeacher(id?: string) {
  if (!id) throw new ApplicationError('unauthenticated', 'Inicia sesión para continuar');
  const teacher = await teacherRepository.byId(id);
  if (!teacher) throw new ApplicationError('unauthenticated', 'Sesión inválida');
  requireAuthorized(teacher);
  return { id: String(teacher._id), name: teacher.name, email: teacher.email };
}
