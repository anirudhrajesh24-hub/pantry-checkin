import 'fake-indexeddb/auto';
import { afterEach, expect, test } from 'vitest';
import { people } from '../rules/testData.ts';
import { openPantry } from './index.ts';

const pantry = openPantry('real');
afterEach(() => pantry.erase());

const details = {
  name: 'Test Family',
  household: people(2, 1),
  phone: '',
  address: '',
  language: '',
  notes: '',
};

test('a saved family can be found by its number', async () => {
  const saved = await pantry.addFamily(details, '2027-01-05');
  expect(saved).toMatchObject({ id: '1001', joinedOn: '2027-01-05', notComing: false });
  expect(await pantry.getFamily('1001')).toEqual(saved);
  expect(await pantry.getFamily('4821')).toBeUndefined();
});

test('a family can stop coming, come back, and never loses its number', async () => {
  await pantry.addFamily(details, '2027-01-05');
  await pantry.setNotComing('1001', true);
  expect(await pantry.getFamily('1001')).toMatchObject({ notComing: true });
  expect((await pantry.addFamily(details, '2027-01-06')).id).toBe('1002');

  await pantry.setNotComing('1001', false);
  expect(await pantry.getFamily('1001')).toMatchObject({ notComing: false });
});

test('two families saved at the same moment get different numbers', async () => {
  const both = await Promise.all([
    pantry.addFamily(details, '2027-01-05'),
    pantry.addFamily(details, '2027-01-05'),
  ]);
  expect(both.map((family) => family.id)).toEqual(['1001', '1002']);
});
