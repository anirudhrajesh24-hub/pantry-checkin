import 'fake-indexeddb/auto';
import { afterEach, beforeEach, expect, test } from 'vitest';
import { people } from '../rules/testData.ts';
import { openPantry } from './index.ts';

const pantry = openPantry('real');
const january5 = new Date(2027, 0, 5, 10, 42);
const checkIn = { familyId: '1001', visitId: 'first', now: january5, anyway: false };

beforeEach(async () => {
  const details = {
    name: 'Test Family',
    phone: '',
    address: '',
    language: '',
    notes: '',
  };
  await pantry.addFamily({ ...details, household: people(2, 1) }, '2027-01-05');
});
afterEach(() => pantry.erase());

test('a visit remembers the household size on that day', async () => {
  const visit = await pantry.checkIn(checkIn);
  expect(visit).toMatchObject({ date: '2027-01-05', household: people(2, 1) });
  expect(await pantry.listVisits('2027-01-05', '2027-01-05')).toEqual([visit]);
});

test('a visit at 11:30 p.m. is saved on that day', async () => {
  const late = { ...checkIn, now: new Date(2027, 0, 5, 23, 30) };
  expect((await pantry.checkIn(late)).date).toBe('2027-01-05');
});

test('pressing Check in twice quickly saves one visit', async () => {
  const [first, second] = await Promise.all([
    pantry.checkIn(checkIn),
    pantry.checkIn({ ...checkIn, now: new Date(january5.getTime() + 80) }),
  ]);
  expect(second).toEqual(first);
  expect(await pantry.listVisits('2027-01-05', '2027-01-05')).toHaveLength(1);
});

test('undo keeps the visit and marks it', async () => {
  await pantry.checkIn(checkIn);
  const later = new Date(2027, 0, 5, 10, 43);
  await pantry.undoVisit('first', later);
  const [visit] = await pantry.listFamilyVisits('1001', '2027-01-03', '2027-01-09');
  expect(visit).toMatchObject({ id: 'first', undoneAt: later.toISOString() });
});

test('the latest visit is the newest one that day', async () => {
  expect(await pantry.latestVisit('2027-01-05')).toBeNull();
  await pantry.checkIn({
    ...checkIn,
    visitId: 'later',
    now: new Date(2027, 0, 5, 11, 0),
  });
  await pantry.checkIn(checkIn);
  expect(await pantry.latestVisit('2027-01-05')).toMatchObject({ id: 'later' });
});
