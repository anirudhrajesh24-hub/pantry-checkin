import 'fake-indexeddb/auto';
import { afterEach, expect, test } from 'vitest';
import { PantryDatabase } from './database.ts';
import { openPantry } from './index.ts';

const pantry = openPantry('real');
afterEach(() => pantry.erase());

test('the right PIN opens, and a wrong one does not', async () => {
  await pantry.setLock('0482');
  expect(await pantry.tryPin('0482')).toBe(true);
  expect(await pantry.tryPin('482')).toBe(false);
  expect(await pantry.tryPin('1234')).toBe(false);
});

test('the recovery code opens, even typed loosely', async () => {
  const code = await pantry.setLock('0482');
  expect(await pantry.tryRecoveryCode(code.toLowerCase().replaceAll('-', ' '))).toBe(
    true,
  );
  expect(await pantry.tryRecoveryCode('AAAA-AAAA-AAAA')).toBe(false);
});

test('neither the PIN nor the code is saved as it is', async () => {
  const code = await pantry.setLock('048213');
  const db = new PantryDatabase('real');
  const saved = JSON.stringify(await db.saved.toArray());
  expect(saved).not.toContain('048213');
  expect(saved).not.toContain(code);
  db.close();
});
