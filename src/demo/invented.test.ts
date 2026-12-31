import { expect, test } from 'vitest';
import { inventName, inventPhone } from './invented.ts';
import { seededRandom } from './random.ts';

test('every phone number is in the range set aside for made-up uses', () => {
  const phones = Array.from({ length: 300 }, (_, index) => inventPhone(index));
  for (const phone of phones) expect(phone).toMatch(/^\d{3}-555-01\d\d$/);
  expect(new Set(phones).size).toBe(300);
});

test('names come from more than one language', () => {
  const random = seededRandom(1);
  const languages = Array.from({ length: 300 }, () => inventName(random).language);
  expect(new Set(languages).size).toBeGreaterThan(3);
});
