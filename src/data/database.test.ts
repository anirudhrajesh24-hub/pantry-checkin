import 'fake-indexeddb/auto';
import { afterEach, expect, test } from 'vitest';
import { makeFamily, makeVisit } from '../rules/testData.ts';
import { PantryDatabase } from './database.ts';
import { Dexie } from 'dexie';
import { openPantry } from './index.ts';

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

test('a pantry from version 0.1.0 keeps its families when the new tables are added', async () => {
  const old = new Dexie('pantry-checkin-pantry');
  old.version(1).stores({
    families: 'id, importId',
    visits: 'id, date, [familyId+date]',
    saved: 'key',
  });
  await old.table('families').add(makeFamily('0042'));
  await old.table('visits').add(makeVisit('0042', '2027-01-05'));
  await old.table('saved').add({ key: 'settings', value: { pantryName: 'Old Pantry' } });
  old.close();

  const pantry = openPantry('real');
  expect(await pantry.listFamilies()).toEqual([makeFamily('0042')]);
  expect(await pantry.listVisits('2027-01-01', '2027-01-31')).toHaveLength(1);
  expect(await pantry.getSettings()).toMatchObject({
    pantryName: 'Old Pantry',
    extraTools: [],
  });
  expect(await pantry.signIn('Rosa Vega', new Date())).toBe(true);
  await pantry.erase();
});
