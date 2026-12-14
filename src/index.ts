import mongoose from 'mongoose';
import { config } from './config.js';
import { initializeIndexes } from './persistence/models.js';
import { createApp } from './app.js';

try {
  await mongoose.connect(config.MONGODB_URI);
  await initializeIndexes(); // El índice que evita reservas duplicadas debe estar listo antes de recibir solicitudes.
  const server = createApp().listen(config.PORT, () => {
    console.log(`API ReservaLab: http://localhost:${config.PORT}`);
    console.log('En desarrollo, abre otra terminal y ejecuta npm run dev (React).');
  });
  for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => {
    server.close(() => { mongoose.disconnect().then(() => process.exit(0)); });
  });
} catch (error) { console.error('No se pudo iniciar ReservaLab:', error); process.exitCode = 1; }
