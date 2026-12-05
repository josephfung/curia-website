import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { playsPlugin } from './scripts/vite-plugin-plays.mjs';

export default defineConfig({
  plugins: [playsPlugin(), react()],
  test: {
    environment: 'node',
  },
});
