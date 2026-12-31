import { monthOf, toLocalDate, weekOf } from '../rules/dates.ts';
import type { Family, Visit } from '../rules/types.ts';
import { inventFamilies } from './practiceFamilies.ts';
import { inventVisits } from './practiceVisits.ts';
import { seededRandom } from './random.ts';

const SEED = 2027;

export function inventPractice(now: Date): { families: Family[]; visits: Visit[] } {
  const random = seededRandom(SEED);
  const families = inventFamilies(random, toLocalDate(now));
  return { families, visits: inventVisits(random, families, now) };
}

/**
 * Practice visits are made around the day they were filled in. In a new week or a new
 * month the reports would open empty, so it is time to make them again.
 */
export function practiceIsStale(filledAt: unknown, now: Date): boolean {
  if (typeof filledAt !== 'string') return true;
  const then = toLocalDate(new Date(filledAt));
  const today = toLocalDate(now);
  return then < weekOf(today).from || then < monthOf(today).from;
}
