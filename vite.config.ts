import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

/**
 * Lets the browser itself refuse any connection to another address. That way "your data
 * never leaves this device" does not depend on us writing every line of code right.
 */
const POLICY = [
  "default-src 'self'",
  "connect-src 'self'",
  "img-src 'self' data: blob:",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
].join('; ');

const securityPolicy: Plugin = {
  name: 'security-policy',
  // Only for the published site. The dev server needs inline scripts to reload pages.
  apply: 'build',
  transformIndexHtml: () => [
    {
      tag: 'meta',
      attrs: { 'http-equiv': 'Content-Security-Policy', content: POLICY },
      injectTo: 'head-prepend',
    },
  ],
};

export default defineConfig({
  // GitHub Pages serves the site from /pantry-checkin/, so the deploy workflow
  // sets BASE_PATH. Everywhere else the site lives at the root.
  base: process.env.BASE_PATH ?? '/',
  plugins: [
    react(),
    securityPolicy,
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
        theme_color: '#f2f4f0',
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
