import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  base: process.env.GITHUB_ACTIONS === 'true' ? '/Khali-art-/' : '/',
  plugins: [react()],
  publicDir: 'Public',
});
