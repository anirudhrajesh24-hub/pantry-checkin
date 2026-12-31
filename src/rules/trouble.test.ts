import { expect, test } from 'vitest';
import { kindOfTrouble } from './trouble.ts';

test('finds the real reason, even inside another error', () => {
  const full = new DOMException('no room', 'QuotaExceededError');
  expect(kindOfTrouble(full)).toBe('full');
  expect(kindOfTrouble(Object.assign(new Error('aborted'), { inner: full }))).toBe(
    'full',
  );
  expect(kindOfTrouble(new DOMException('', 'InvalidStateError'))).toBe('noStorage');
  expect(kindOfTrouble(new Error('?'))).toBe('unknown');
  expect(kindOfTrouble('just text')).toBe('unknown');
});
