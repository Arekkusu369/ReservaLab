import SwaggerParser from '@apidevtools/swagger-parser';

try {
  const api = await SwaggerParser.validate('docs/openapi.yaml');
  console.log(`OpenAPI válido: ${api.info.title} ${api.info.version}`);
} catch (error) { console.error(error); process.exitCode = 1; }
