import { defineConfig } from 'vite';

const proxy = {
  '/api/v1': process.env.SECRET_SANTA_API_URL || 'http://127.0.0.1:8080',
};

export default defineConfig({
  esbuild: { jsx: 'automatic' },
  server: { host: '127.0.0.1', proxy },
  preview: { proxy },
});
