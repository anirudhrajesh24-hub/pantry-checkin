import { expect, test } from 'vitest';
import { seededRandom } from './random.ts';

const many = (seed: number) => {
  const random = seededRandom(seed);
  return Array.from({ length: 500 }, () => random.between(1, 6));
};

test('the same seed always gives the same numbers', () => {
  expect(many(7)).toEqual(many(7));
  expect(many(7)).not.toEqual(many(8));
});

test('numbers stay in range and reach both ends', () => {
  expect([...new Set(many(7))].toSorted()).toEqual([1, 2, 3, 4, 5, 6]);
});

test('shuffling keeps every item', () => {
  const shuffled = seededRandom(7).shuffle([1, 2, 3, 4, 5]);
  expect(shuffled.toSorted()).toEqual([1, 2, 3, 4, 5]);
});
