import 'dotenv/config';

// Validación sencilla de la configuración, sin una biblioteca adicional.
export const config = {
  PORT: Number(process.env.PORT ?? 3000),
  MONGODB_URI: process.env.MONGODB_URI ?? 'mongodb://127.0.0.1:27017/reservalab',
  SESSION_SECRET: process.env.SESSION_SECRET ?? '',
  NODE_ENV: process.env.NODE_ENV ?? 'development',
  APP_ORIGIN: process.env.APP_ORIGIN ?? 'http://localhost:5173',
  CANCELLATION_NOTICE_HOURS: Number(process.env.CANCELLATION_NOTICE_HOURS ?? 0)
};

if (config.SESSION_SECRET.length < 32 || config.SESSION_SECRET.startsWith('REEMPLAZAR'))
  throw new Error('Falta configurar SESSION_SECRET. Ejecuta npm run setup para crear tu .env.');
if (!Number.isInteger(config.PORT) || config.PORT < 1 || config.PORT > 65535)
  throw new Error('PORT debe ser un número entre 1 y 65535.');
if (!Number.isFinite(config.CANCELLATION_NOTICE_HOURS) || config.CANCELLATION_NOTICE_HOURS < 0)
  throw new Error('CANCELLATION_NOTICE_HOURS debe ser un número mayor o igual a 0.');
if (!['development', 'test', 'production'].includes(config.NODE_ENV))
  throw new Error('NODE_ENV debe ser development, test o production.');
if (!config.MONGODB_URI.startsWith('mongodb://') && !config.MONGODB_URI.startsWith('mongodb+srv://'))
  throw new Error('MONGODB_URI debe ser una dirección de MongoDB.');
try { new URL(config.APP_ORIGIN); }
catch { throw new Error('APP_ORIGIN debe ser una URL válida.'); }
