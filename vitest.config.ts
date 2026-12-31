import { defineConfig } from 'vitest/config';

// Tests run in a place that changes its clocks, so date mistakes show up here
// and not at a pantry.
process.env.TZ = 'America/New_York';

export default defineConfig({
  test: { include: ['src/**/*.test.ts'] },
});
