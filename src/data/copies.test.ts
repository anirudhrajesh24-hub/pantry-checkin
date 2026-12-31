import 'fake-indexeddb/auto';
import { afterEach, expect, test } from 'vitest';
import { NOT_IN_OLD_COPIES } from '../rules/copy.ts';
import { DEFAULT_SETTINGS } from '../rules/settings.ts';
import { makeFamily, makeVisit } from '../rules/testData.ts';
import { openPantry } from './index.ts';

const pantry = openPantry('real');
afterEach(() => pantry.erase());

const now = new Date(2027, 0, 5, 12, 0);
const { id: _, ...details } = makeFamily('1001');

test('a copy brings back families, visits and settings, but not the PIN', async () => {
  await pantry.saveSettings({ ...DEFAULT_SETTINGS, pantryName: 'Before' });
  await pantry.setLock('1111');
  await pantry.addFamily(details, '2027-01-01');
  await pantry.checkIn({ visitId: 'v1', familyId: '1001', now, anyway: false });
  await pantry.signIn('Rosa Vega', now);
  await pantry.addItem({ name: 'Rice', lowBelow: 10 }, 24, now);
  const { contents } = await pantry.openCopy(await pantry.makeCopy(now));
  expect(await pantry.getLastCopy()).toEqual(now);

  await pantry.addFamily(details, '2027-01-02');
  await pantry.saveSettings({ ...DEFAULT_SETTINGS, pantryName: 'After' });
  await pantry.setLock('2222');
  await pantry.bringBack(contents);

  expect(await pantry.listFamilies()).toHaveLength(1);
  expect(await pantry.listVisits('2027-01-05', '2027-01-05')).toHaveLength(1);
  expect(await pantry.listShifts('2027-01-05', '2027-01-05')).toHaveLength(1);
  expect(await pantry.listStock()).toMatchObject([{ name: 'Rice', amount: 24 }]);
  expect((await pantry.getSettings())?.pantryName).toBe('Before');
  expect((await pantry.tryPin('2222', now)).opened).toBe(true);
});

test('if bringing a copy back fails, what was here stays', async () => {
  await pantry.addFamily(details, '2027-01-01');
  const twice = [makeVisit('1001', '2027-01-05'), makeVisit('1001', '2027-01-05')];
  const broken = {
    settings: DEFAULT_SETTINGS,
    families: [],
    visits: twice,
    ...NOT_IN_OLD_COPIES,
  };
  await expect(pantry.bringBack(broken)).rejects.toThrow();
  expect(await pantry.listFamilies()).toHaveLength(1);
});
