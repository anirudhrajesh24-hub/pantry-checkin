import { describe, expect, test } from 'vitest';
import { isFamilyId, toFamilyId } from './familyId.ts';

describe('family numbers', () => {
  test('are exactly 4 digits', () => {
    expect(isFamilyId('0042')).toBe(true);
    for (const bad of ['42', '10010', '10a1', '', ' 1001']) {
      expect(isFamilyId(bad)).toBe(false);
    }
  });

  test('get back the zeros a spreadsheet dropped', () => {
    expect(toFamilyId(42)).toBe('0042');
    expect(toFamilyId(' 7 ')).toBe('0007');
    expect(toFamilyId('0042')).toBe('0042');
  });

  test('are not guessed when the text is something else', () => {
    for (const bad of ['', '12345', 'A12', '4.5', -3]) expect(toFamilyId(bad)).toBeNull();
  });
});
