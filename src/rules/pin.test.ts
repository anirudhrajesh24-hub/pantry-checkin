import { expect, test } from 'vitest';
import { isPin, newRecoveryCode, tidyRecoveryCode } from './pin.ts';

test('a PIN is 4 to 6 digits', () => {
  for (const good of ['1234', '00000', '123456']) expect(isPin(good)).toBe(true);
  for (const bad of ['123', '1234567', '12a4', '']) expect(isPin(bad)).toBe(false);
});

test('recovery codes are different every time and easy to read', () => {
  const codes = Array.from({ length: 200 }, newRecoveryCode);
  expect(new Set(codes).size).toBe(200);
  for (const code of codes) {
    expect(code).toMatch(/^[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/);
    expect(code).not.toMatch(/[O0I1LS5Z2]/);
  }
});

test('a recovery code can be typed loosely', () => {
  expect(tidyRecoveryCode(' k7mp q3rt-9xwd ')).toBe('K7MPQ3RT9XWD');
});
