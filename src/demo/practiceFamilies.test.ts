import { expect, test } from 'vitest';
import { countPeople } from '../rules/types.ts';
import { inventFamilies } from './practiceFamilies.ts';
import { seededRandom } from './random.ts';

const invent = () => inventFamilies(seededRandom(2027), '2027-01-05');
const families = invent();

test('there are 300 families, the same every time', () => {
  expect(families).toHaveLength(300);
  expect(invent()).toEqual(families);
  expect(families[0]?.id).toBe('1001');
  expect(families.at(-1)?.id).toBe('1300');
});

test('every household has somebody in it, and sizes vary', () => {
  const sizes = new Set(families.map(({ household }) => countPeople(household)));
  expect(Math.min(...sizes)).toBe(1);
  expect(sizes.size).toBeGreaterThan(5);
});

test('nobody joined in the future', () => {
  for (const { joinedOn } of families) expect(joinedOn! <= '2027-01-05').toBe(true);
});
