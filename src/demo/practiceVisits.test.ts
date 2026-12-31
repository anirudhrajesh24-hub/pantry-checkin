import { describe, expect, test } from 'vitest';
import { monthOf, toLocalDate, weekOf } from '../rules/dates.ts';
import { buildReport } from '../rules/report.ts';
import { alreadyCame } from '../rules/visitLimit.ts';
import { inventFamilies } from './practiceFamilies.ts';
import { inventVisits, practiceDays } from './practiceVisits.ts';
import { seededRandom } from './random.ts';

function invent(now: Date) {
  const random = seededRandom(2027);
  const families = inventFamilies(random, toLocalDate(now));
  return { families, visits: inventVisits(random, families, now) };
}

// A Sunday, the first of a month, one minute past midnight, and ordinary days.
const moments = [
  new Date(2027, 0, 3, 9, 0),
  new Date(2027, 0, 1, 0, 1),
  new Date(2027, 0, 5, 11, 15),
  new Date(2027, 0, 7, 8, 0),
  new Date(2027, 2, 14, 3, 30),
  new Date(2027, 0, 9, 20, 0),
];

describe.each(moments)('practice visits made at %s', (now) => {
  const today = toLocalDate(now);
  const { families, visits } = invent(now);
  const visitsOf = (id: string) => visits.filter((visit) => visit.familyId === id);

  test('fill this week and this month', () => {
    expect(buildReport({ families, visits, ...weekOf(today) }).visits).toBeGreaterThan(
      39,
    );
    expect(buildReport({ families, visits, ...monthOf(today) }).visits).toBeGreaterThan(
      39,
    );
  });

  test('never happen in the future', () => {
    for (const visit of visits) {
      expect(visit.at <= now.toISOString()).toBe(true);
      expect(toLocalDate(new Date(visit.at))).toBe(visit.date);
    }
  });

  test('leave families 1001 and 1204 free to check in, and 1002 already here', () => {
    expect(alreadyCame('week', today, visitsOf('1001'))).toBeNull();
    expect(alreadyCame('week', today, visitsOf('1204'))).toBeNull();
    expect(families.find(({ id }) => id === '1204')?.name).toBe('Mateo Robledo');
    expect(alreadyCame('week', today, visitsOf('1002'))).not.toBeNull();
  });

  test('bring 40 to 60 families each day, none twice in a week', () => {
    for (const day of practiceDays(today)) {
      const count = visits.filter((visit) => visit.date === day).length;
      expect(count).toBeGreaterThanOrEqual(40);
      expect(count).toBeLessThanOrEqual(60);
    }
    const perWeek = visits.map((visit) => `${visit.familyId} ${weekOf(visit.date).from}`);
    expect(new Set(perWeek).size).toBe(perWeek.length);
  });
});
