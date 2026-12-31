import 'fake-indexeddb/auto';
import { afterEach, expect, test } from 'vitest';
import { makeFamily } from '../rules/testData.ts';
import { openPantry } from './index.ts';

const pantry = openPantry('real');
afterEach(() => pantry.erase());

const today = '2027-01-05';
const now = new Date(2027, 0, 5, 10, 0);
const { id: _, ...details } = makeFamily('1001');
const checkIn = (visitId: string) =>
  pantry.checkIn({ visitId, familyId: '1001', now, anyway: false });

test('each check-in makes the line shorter, and undo puts them back', async () => {
  await pantry.addFamily(details, today);
  await pantry.moveLine(today, 1);
  await pantry.moveLine(today, 1);
  await checkIn('v1');
  // The same press twice is still one check-in.
  await checkIn('v1');
  expect(await pantry.countLine(today)).toBe(1);
  await pantry.undoVisit('v1', now);
  expect(await pantry.countLine(today)).toBe(2);
});

test('the line never goes below nobody', async () => {
  await pantry.addFamily(details, today);
  await pantry.moveLine(today, -1);
  await checkIn('v1');
  expect(await pantry.countLine(today)).toBe(0);
});

test('nothing is counted until someone starts, and a new day starts empty', async () => {
  await pantry.addFamily(details, today);
  await checkIn('v1');
  await pantry.undoVisit('v1', now);
  expect(await pantry.countLine(today)).toBe(0);
  await pantry.moveLine(today, 1);
  expect(await pantry.countLine('2027-01-07')).toBe(0);
});
