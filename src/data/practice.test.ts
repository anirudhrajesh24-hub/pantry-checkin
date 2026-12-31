import 'fake-indexeddb/auto';
import { afterEach, expect, test } from 'vitest';
import { people } from '../rules/testData.ts';
import { openPantry, openPractice } from './index.ts';

const tuesday = new Date(2027, 0, 5, 12, 0);
const details = {
  name: 'Added In Practice',
  household: people(1),
  phone: '',
  address: '',
  language: '',
  notes: '',
};

afterEach(async () => {
  await openPantry('practice').erase();
  await openPantry('real').erase();
});

test('practice families never reach the real pantry', async () => {
  const practice = await openPractice(tuesday);
  await practice.addFamily(details, '2027-01-05');
  expect(await practice.listFamilies()).toHaveLength(301);
  expect(await openPantry('real').listFamilies()).toEqual([]);
});

test('practice keeps what you did this week, then starts fresh', async () => {
  await (await openPractice(tuesday)).addFamily(details, '2027-01-05');

  const saturday = await openPractice(new Date(2027, 0, 9, 12, 0));
  expect(await saturday.listFamilies()).toHaveLength(301);

  const nextWeek = await openPractice(new Date(2027, 0, 10, 12, 0));
  expect(await nextWeek.listFamilies()).toHaveLength(300);
});
