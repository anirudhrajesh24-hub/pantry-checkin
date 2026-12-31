import { defineConfig, devices } from '@playwright/test';

const chrome = {
  ...devices['Desktop Chrome'],
  // Lets a computer that already has Chromium use its own copy.
  launchOptions: { executablePath: process.env.CHROMIUM_PATH },
};
const safari = devices['Desktop Safari'];

const sizes = {
  'tablet wide': { width: 1024, height: 768 },
  'tablet tall': { width: 768, height: 1024 },
  laptop: { width: 1366, height: 768 },
};

export default defineConfig({
  testDir: 'tests',
  testIgnore: 'live/**',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: 'http://localhost:4173',
    timezoneId: 'America/New_York',
    locale: 'en-US',
    actionTimeout: 5000,
  },
  projects: Object.entries(sizes).flatMap(([size, viewport]) => [
    { name: `chromium ${size}`, use: { ...chrome, viewport } },
    { name: `webkit ${size}`, use: { ...safari, viewport } },
  ]),
  // The tests use the built site, because that is what pantries get.
  webServer: {
    command: 'npm run build && npm run preview -- --port 4173 --strictPort',
    url: 'http://localhost:4173',
    reuseExistingServer: !process.env.CI,
  },
});
