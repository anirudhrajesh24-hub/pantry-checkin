import 'fake-indexeddb/auto';
import { afterEach, expect, test } from 'vitest';
import { openPantry } from './index.ts';

const pantry = openPantry('real');
afterEach(() => pantry.erase());

const nine = new Date(2027, 0, 5, 9, 0);
const noon = new Date(2027, 0, 5, 12, 0);
const today = () => pantry.listShifts('2027-01-05', '2027-01-05');

test('sign in, sign out, and undo it', async () => {
  expect(await pantry.signIn('Rosa Vega', nine)).toBe(true);
  expect(await pantry.signIn('rosa vega', nine)).toBe(false);
  const [shift] = await today();
  await pantry.signOut(shift!.id, noon);
  expect((await today())[0]?.end).toBe(noon.toISOString());
  await pantry.undoSignOut(shift!.id);
  expect((await today())[0]?.end).toBeNull();
});

test('someone can come back later the same day', async () => {
  await pantry.signIn('Rosa Vega', nine);
  await pantry.signOut((await today())[0]!.id, noon);
  expect(await pantry.signIn('Rosa Vega', noon)).toBe(true);
  expect(await today()).toHaveLength(2);
});

test('a forgotten sign-out turns up the next day', async () => {
  await pantry.signIn('Rosa Vega', nine);
  expect(await pantry.listForgotten('2027-01-05')).toEqual([]);
  expect(await pantry.listForgotten('2027-01-06')).toHaveLength(1);
});
