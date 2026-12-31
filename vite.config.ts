import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  // GitHub Pages serves the site from /pantry-checkin/, so the deploy workflow
  // sets BASE_PATH. Everywhere else the site lives at the root.
  base: process.env.BASE_PATH ?? '/',
  plugins: [
    react(),
    VitePWA({
      // A new version waits until someone asks for it. It must never reload the page
      // in the middle of a check-in.
      registerType: 'prompt',
      injectRegister: false,
      manifest: {
        name: 'Pantry Check-In',
        short_name: 'Check-In',
        description: 'A simple check-in for small food pantries.',
        display: 'standalone',
        background_color: '#ffffff',
        theme_color: '#14532d',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          {
            src: 'icon-maskable-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{html,js,css,woff2,svg,png}'],
      },
    }),
  ],
});
