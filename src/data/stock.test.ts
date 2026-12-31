import 'fake-indexeddb/auto';
import { afterEach, expect, test } from 'vitest';
import { openPantry } from './index.ts';

const pantry = openPantry('real');
afterEach(() => pantry.erase());

const now = new Date(2027, 0, 5, 10, 0);
const rice = { name: 'Rice', lowBelow: 10 };

test('items come in, go out, and an undo puts them back', async () => {
  await pantry.addItem(rice, 24, now);
  const [item] = await pantry.listStock();
  const move = await pantry.moveStock(item!.id, -20, now);
  expect(await pantry.listStock()).toMatchObject([{ amount: 4, low: true }]);
  await pantry.undoMove(move);
  expect(await pantry.listStock()).toMatchObject([{ amount: 24, low: false }]);
});

test('removing an item takes its history too, and leaves the others', async () => {
  await pantry.addItem(rice, 24, now);
  await pantry.addItem({ name: 'Beans', lowBelow: 0 }, 5, now);
  const [, item] = await pantry.listStock();
  await pantry.removeItem(item!.id);
  expect(await pantry.listStock()).toMatchObject([{ name: 'Beans', amount: 5 }]);
  expect(await pantry.listMoves(item!.id)).toEqual([]);
});
