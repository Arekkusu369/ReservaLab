import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { randomBytes } from 'node:crypto';
import { parse } from 'dotenv';

if (existsSync('.env')) {
  const original = readFileSync('.env', 'utf8');
  const secret = parse(original).SESSION_SECRET ?? '';
  if (secret.length >= 32 && !secret.startsWith('REEMPLAZAR')) {
    console.log('Ya existe .env con un SESSION_SECRET válido. Se conserva tu configuración.');
  } else {
    const newLine = `SESSION_SECRET=${randomBytes(48).toString('hex')}`;
    const pattern = /^[\t ]*(?:export[\t ]+)?SESSION_SECRET[\t ]*=[^\r\n]*/gm;
    const updated = pattern.test(original)
      ? original.replace(pattern, newLine)
      : original + (original.endsWith('\n') ? '' : '\n') + newLine + '\n';
    writeFileSync('.env', updated);
    console.log('SESSION_SECRET configurado. Se conservaron las demás opciones de .env.');
  }
} else {
  const template = readFileSync('.env.example', 'utf8');
  const content = template.replace(
    'REEMPLAZAR_POR_UN_SECRETO_ALEATORIO_DE_32_CARACTERES_O_MAS',
    randomBytes(48).toString('hex')
  );
  writeFileSync('.env', content, { flag: 'wx' });
  console.log('.env creado con un secreto aleatorio. Revisa MONGODB_URI y DEMO_PASSWORD.');
}
