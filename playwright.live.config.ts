import { defineConfig, devices } from '@playwright/test';

// Opens the published site after each release. See .github/workflows/deploy.yml.
export default defineConfig({
  testDir: 'tests/live',
  retries: 3,
  use: {
    ...devices['Desktop Chrome'],
    baseURL: process.env.LIVE_URL,
    launchOptions: { executablePath: process.env.CHROMIUM_PATH },
  },
});
