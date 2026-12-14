import { it, expect } from 'vitest';
import { readFile } from 'node:fs/promises';
import session from 'express-session';
import request from 'supertest';
import SwaggerParser from '@apidevtools/swagger-parser';
import { createApp } from '../src/app.js';

it('el contrato OpenAPI es válido y describe los cuatro flujos y sus errores', async () => {
  const api = await SwaggerParser.validate('docs/openapi.yaml');
  expect(api.info.version).toBe('0.3.0');
  expect(api.paths?.['/api/health']?.get).toBeDefined();
  expect(api.paths?.['/health']?.get?.security).toEqual([]);
  expect(api.paths?.['/openapi.yaml']?.get?.security).toEqual([]);
  expect(api).toHaveProperty('components.schemas.ReservationInput.additionalProperties', false);
  expect(api.paths?.['/api/auth/login']?.post?.responses).toHaveProperty('401');
  expect(api.paths?.['/api/auth/me']?.get).toBeDefined();
  expect(api.paths?.['/api/auth/logout']?.post?.responses).toHaveProperty('204');
  expect(api.paths?.['/api/rooms']?.get?.responses).toHaveProperty('400');
  expect(api.paths?.['/api/reservations']?.get).toBeDefined();
  expect(api.paths?.['/api/reservations']?.post?.responses).toHaveProperty('409');
  expect(api.paths?.['/api/reservations/{id}']?.delete?.responses).toHaveProperty('403');
});

it('sirve el contrato completo y ambas rutas de estado sin iniciar sesión', async () => {
  const app = createApp(new session.MemoryStore());
  for (const path of ['/health', '/api/health'])
    await request(app).get(path).expect(200, { status: 'ok' });
  const response = await request(app).get('/openapi.yaml').expect(200).expect('Content-Type', /application\/yaml/);
  expect(response.text).toBe(await readFile('docs/openapi.yaml', 'utf8'));
  await request(app).get('/api/reservations').expect(401);
});
