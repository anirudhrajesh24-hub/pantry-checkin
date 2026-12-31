import 'fake-indexeddb/auto';
import { afterEach, expect, test } from 'vitest';
import { checkRows } from '../rules/importRows.ts';
import { openPantry } from './index.ts';

const pantry = openPantry('real');
afterEach(() => pantry.erase());

const now = new Date(2027, 0, 5, 10, 0);
const rows = checkRows(
  [
    ['ID', 'Name', 'Adults'],
    ['', 'No Number', '1'],
    ['1001', 'First', '1'],
    ['0042', 'Second', '2'],
  ],
  { id: 0, name: 1, adults: 2 },
  [],
);

test('saves a list, and gives numbers to families that had none', async () => {
  const last = await pantry.saveImport(rows, 'list.csv', now);
  expect(last).toMatchObject({ fileName: 'list.csv', families: 3 });
  const families = await pantry.listFamilies();
  // 1001 is on the list further down, so it must not be handed out first.
  expect(families.map(({ id, name }) => `${id} ${name}`)).toEqual([
    '0042 Second',
    '1001 First',
    '1002 No Number',
  ]);
});

test('if one family can not be saved, none are', async () => {
  await pantry.saveImport(rows.slice(1), 'list.csv', now);
  await expect(pantry.saveImport(rows, 'again.csv', now)).rejects.toThrow();
  expect(await pantry.listFamilies()).toHaveLength(2);
  expect((await pantry.getLastImport())?.fileName).toBe('list.csv');
});

test('undoing a list keeps families that have already come', async () => {
  const { id } = await pantry.saveImport(rows, 'list.csv', now);
  await pantry.checkIn({ visitId: 'v1', familyId: '1001', now, anyway: false });
  expect(await pantry.undoImport(id)).toEqual({ removed: 2, kept: 1 });
  expect((await pantry.listFamilies()).map((family) => family.id)).toEqual(['1001']);
  expect(await pantry.getLastImport()).toBeUndefined();
});
