import 'fake-indexeddb/auto';
import { afterEach, expect, test } from 'vitest';
import { PantryDatabase } from './database.ts';
import { openPantry } from './index.ts';

const pantry = openPantry('real');
const now = new Date(2027, 0, 5, 10, 0);
const opens = async (pin: string, at = now) => (await pantry.tryPin(pin, at)).opened;
afterEach(() => pantry.erase());

test('the right PIN opens, and a wrong one does not', async () => {
  await pantry.setLock('0482');
  expect(await opens('0482')).toBe(true);
  expect(await opens('482')).toBe(false);
  expect(await opens('1234')).toBe(false);
});

test('the recovery code opens, even typed loosely', async () => {
  const code = await pantry.setLock('0482');
  const loosely = code.toLowerCase().replaceAll('-', ' ');
  expect(await pantry.tryRecoveryCode(loosely, now)).toEqual({ opened: true });
  const wrong = await pantry.tryRecoveryCode('AAAA-AAAA-AAAA', now);
  expect(wrong.opened).toBe(false);
});

test('neither the PIN nor the code is saved as it is', async () => {
  const code = await pantry.setLock('048213');
  const db = new PantryDatabase('real');
  const saved = JSON.stringify(await db.saved.toArray());
  expect(saved).not.toContain('048213');
  expect(saved).not.toContain(code);
  db.close();
});

test('after 5 wrong tries, even the right PIN has to wait', async () => {
  await pantry.setLock('0482');
  for (let tries = 0; tries < 4; tries += 1) await opens('1111');
  expect(await pantry.tryPin('1111', now)).toEqual({
    opened: false,
    waitUntil: new Date(now.getTime() + 30_000),
  });
  expect(await opens('0482', new Date(now.getTime() + 29_000))).toBe(false);
  expect(await opens('0482', new Date(now.getTime() + 30_000))).toBe(true);
  expect(await pantry.tryPin('1111', now)).toEqual({ opened: false, waitUntil: null });
});
