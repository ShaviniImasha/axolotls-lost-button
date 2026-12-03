import { defineConfig } from 'vite';

export default defineConfig(({ command }) => ({
  // Vite serves the dev app from the origin root. Keep the production build
  // relative so it also works when dist/ is opened from a static host.
  base: command === 'serve' ? '/' : './',
  server: {
    host: 'localhost',
    proxy: {
      '/api': {
        target: process.env.VITE_BACKEND_URL || 'http://localhost:3001',
        changeOrigin: true,
      },
    },
  },
}));
