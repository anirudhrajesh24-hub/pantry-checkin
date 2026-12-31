import { describe, expect, test } from 'vitest';
import { isFamilyId, nextFamilyId, toFamilyId } from './familyId.ts';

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

describe('the next family number', () => {
  const range = (from: number, to: number) =>
    Array.from({ length: to - from + 1 }, (_, i) => String(from + i).padStart(4, '0'));

  test('starts at 1001', () => {
    expect(nextFamilyId([])).toEqual({ id: '1001', runningLow: null });
    expect(nextFamilyId(['0042']).id).toBe('1001');
  });

  test('follows the highest one used and leaves gaps alone', () => {
    expect(nextFamilyId(['1001', '1005']).id).toBe('1006');
  });

  test('goes back to the lowest never used once 9999 is taken', () => {
    expect(nextFamilyId(['0001', '0002', '9999']).id).toBe('0003');
  });

  test('warns when fewer than 100 are left', () => {
    expect(nextFamilyId(range(1, 9899)).runningLow).toBeNull();
    expect(nextFamilyId(range(1, 9900)).runningLow).toBe(99);
  });

  test('says so when none are left', () => {
    expect(nextFamilyId(range(1, 9999))).toEqual({ id: null, runningLow: 0 });
  });
});
