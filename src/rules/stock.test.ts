import { expect, test } from 'vitest';
import { countStock, readAmount, type StockMove } from './stock.ts';

const rice = { id: 'rice', name: 'Rice', lowBelow: 10 };
const beans = { id: 'beans', name: 'Beans', lowBelow: 0 };

let next = 0;
const move = (itemId: string, change: number): StockMove => ({
  id: `move ${(next += 1)}`,
  itemId,
  date: '2027-01-05',
  at: '2027-01-05T15:00:00.000Z',
  change,
});

test('what came in minus what went out', () => {
  const moves = [move('rice', 24), move('beans', 5), move('rice', -14)];
  expect(countStock([rice, beans], moves)).toEqual([
    { ...beans, amount: 5, low: false },
    { ...rice, amount: 10, low: false },
  ]);
});

test('low means fewer than the number chosen, and 0 means never', () => {
  const [emptyBeans, lowRice] = countStock([rice, beans], [move('rice', 9)]);
  expect(lowRice?.low).toBe(true);
  expect(emptyBeans).toMatchObject({ amount: 0, low: false });
});

test('only whole numbers above 0 count as an amount', () => {
  expect(readAmount(' 12 ')).toBe(12);
  for (const text of ['', '0', '-3', '1.5', 'ten', '1e3']) {
    expect(readAmount(text)).toBeNull();
  }
});
