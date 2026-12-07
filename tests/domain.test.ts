import { describe, it, expect } from 'vitest';
import { startOfSlot } from '../src/domain/time.js';
import { validateReservation } from '../src/domain/validation.js';

describe('Pruebas unitarias de las reglas de dominio (sin MongoDB)', () => {
  it('convierte 08:00 de Guayaquil a 13:00 UTC y rechaza una fecha inexistente', () => {
    expect(startOfSlot('2027-01-10', 8).toUTC().toISO()).toBe('2027-01-10T13:00:00.000Z');
    expect(() => startOfSlot('2027-02-30', 8)).toThrow('Fecha inválida');
  });
  it('acepta bloques enteros y rechaza una hora fraccionaria o enviada como texto', () => {
    const data = { room: '507f1f77bcf86cd799439011', date: '2027-01-10', slot: 8 };
    expect(validateReservation(data)).toEqual(data);
    expect(() => validateReservation({ ...data, slot: 8.5 })).toThrow();
    expect(() => validateReservation({ ...data, slot: '8' })).toThrow();
  });
});
