import { it, expect } from 'vitest';
import SwaggerParser from '@apidevtools/swagger-parser';

it('el contrato OpenAPI es válido y describe los cuatro flujos y sus errores', async () => {
  const api = await SwaggerParser.validate('docs/openapi.yaml');
  expect(api.info.version).toBe('0.3.0');
  expect(api.paths?.['/api/health']?.get).toBeDefined();
  expect(api.paths?.['/api/auth/login']?.post?.responses).toHaveProperty('401');
  expect(api.paths?.['/api/auth/me']?.get).toBeDefined();
  expect(api.paths?.['/api/auth/logout']?.post?.responses).toHaveProperty('204');
  expect(api.paths?.['/api/rooms']?.get?.responses).toHaveProperty('400');
  expect(api.paths?.['/api/reservations']?.get).toBeDefined();
  expect(api.paths?.['/api/reservations']?.post?.responses).toHaveProperty('409');
  expect(api.paths?.['/api/reservations/{id}']?.delete?.responses).toHaveProperty('403');
});
