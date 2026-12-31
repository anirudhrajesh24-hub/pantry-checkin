import { expect, test } from 'vitest';
import { AGE_GROUPS, ageRange } from './ages.ts';

test('age groups meet with no gap and no overlap', () => {
  expect(AGE_GROUPS.adults.from).toBe(AGE_GROUPS.children.to + 1);
  expect(AGE_GROUPS.seniors.from).toBe(AGE_GROUPS.adults.to + 1);
});

test('age groups are written in plain words', () => {
  expect(ageRange('children')).toBe('0 to 17');
  expect(ageRange('seniors')).toBe('60 and up');
});
