import 'fake-indexeddb/auto';
import { afterEach, expect, test } from 'vitest';
import { DEFAULT_SETTINGS } from '../rules/settings.ts';
import { openPantry } from './index.ts';

const pantry = openPantry('real');
afterEach(() => pantry.erase());

test('a pantry has no settings until it is set up', async () => {
  expect(await pantry.getSettings()).toBeNull();
  const settings = { ...DEFAULT_SETTINGS, pantryName: 'Test Pantry' };
  await pantry.saveSettings(settings);
  expect(await pantry.getSettings()).toEqual(settings);
});
