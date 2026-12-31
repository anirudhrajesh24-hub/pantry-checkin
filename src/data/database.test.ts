import 'fake-indexeddb/auto';
import { afterEach, expect, test } from 'vitest';
import { makeFamily, makeVisit } from '../rules/testData.ts';
import { PantryDatabase } from './database.ts';

const db = new PantryDatabase('real');
afterEach(() => db.delete({ disableAutoOpen: false }));

test('families and visits are saved whole', async () => {
  const family = makeFamily('0042', { name: 'Test Family', notes: 'no peanuts' });
  const visit = makeVisit('0042', '2027-01-05');
  await db.families.add(family);
  await db.visits.add(visit);

  expect(await db.families.get('0042')).toEqual(family);
  expect(await db.visits.get(visit.id)).toEqual(visit);
});
