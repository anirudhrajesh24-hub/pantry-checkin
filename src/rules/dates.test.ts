import { describe, expect, test } from 'vitest';
import {
  addDays,
  daysBetween,
  isLocalDate,
  monthOf,
  toLocalDate,
  weekOf,
} from './dates.ts';

describe('local dates', () => {
  test('a visit at 11:30 p.m. stays on that day', () => {
    const lateEvening = new Date(2027, 0, 5, 23, 30);
    expect(toLocalDate(lateEvening)).toBe('2027-01-05');
    // The same moment is already January 6 in UTC. That is the mistake we avoid.
    expect(lateEvening.toISOString().slice(0, 10)).toBe('2027-01-06');
  });

  test('the days the clocks change are still one day each', () => {
    // In New York the clocks change on March 14 and November 7 in 2027.
    expect(toLocalDate(new Date(2027, 2, 14, 23, 30))).toBe('2027-03-14');
    expect(toLocalDate(new Date(2027, 10, 7, 0, 30))).toBe('2027-11-07');
    expect(daysBetween('2027-03-13', '2027-03-15')).toHaveLength(3);
    expect(daysBetween('2027-11-06', '2027-11-08')).toHaveLength(3);
    expect(addDays('2027-03-13', 1)).toBe('2027-03-14');
    expect(addDays('2027-11-08', -1)).toBe('2027-11-07');
  });

  test('weeks run Sunday to Saturday', () => {
    expect(weekOf('2027-01-05')).toEqual({ from: '2027-01-03', to: '2027-01-09' });
    expect(weekOf('2027-01-10').from).toBe('2027-01-10');
    expect(weekOf('2027-01-01').from).toBe('2026-12-27');
  });

  test('months end on the right day', () => {
    expect(monthOf('2027-02-10')).toEqual({ from: '2027-02-01', to: '2027-02-28' });
    expect(monthOf('2028-02-10').to).toBe('2028-02-29');
    expect(monthOf('2026-12-31').to).toBe('2026-12-31');
  });

  test('impossible dates are refused', () => {
    expect(isLocalDate('2027-01-05')).toBe(true);
    for (const bad of ['2027-02-30', '1/5/2027', '', '2027-1-5']) {
      expect(isLocalDate(bad)).toBe(false);
    }
  });
});
