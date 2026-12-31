import { expect, test } from 'vitest';
import { rangeFor } from './range.ts';

const thursday = '2027-01-07';

test('this week starts on Sunday and stops today', () => {
  expect(rangeFor('week', thursday)).toEqual({ from: '2027-01-03', to: thursday });
});

test('this month starts on the 1st and stops today', () => {
  expect(rangeFor('month', thursday)).toEqual({ from: '2027-01-01', to: thursday });
});

test('last month is a whole month, even across a new year', () => {
  const december = { from: '2026-12-01', to: '2026-12-31' };
  expect(rangeFor('lastMonth', thursday)).toEqual(december);
  expect(rangeFor('lastMonth', '2027-03-31').to).toBe('2027-02-28');
});
