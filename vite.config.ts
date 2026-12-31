import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  // GitHub Pages serves the site from /pantry-checkin/, so the deploy workflow
  // sets BASE_PATH. Everywhere else the site lives at the root.
  base: process.env.BASE_PATH ?? '/',
  plugins: [react()],
});
