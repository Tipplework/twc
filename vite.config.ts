import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { pageMeta } from './scripts/page-meta';

export default defineConfig({
  server: {
    host: '0.0.0.0',
    port: 8080,
  },
  plugins: [react(), pageMeta()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
});
