import { configDefaults, defineConfig } from 'vitest/config';
import path from 'node:path';
export default defineConfig({ test: {
  exclude: [...configDefaults.exclude, 'modularidad-ts-main/**', '.cache/**'],
  fileParallelism: false, hookTimeout: 180000, testTimeout: 30000, env: {
  MONGOMS_DOWNLOAD_DIR: path.resolve('.cache/mongodb-binaries'),
  NODE_ENV: 'test', MONGODB_URI: 'mongodb://127.0.0.1:27017/reservalab_test',
  SESSION_SECRET: 'test-only-secret-at-least-thirty-two-characters', APP_ORIGIN: 'http://localhost:3000', CANCELLATION_NOTICE_HOURS: '0'
} } });
