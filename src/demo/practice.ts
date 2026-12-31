import { monthOf, toLocalDate, weekOf } from '../rules/dates.ts';
import type { Family, Visit } from '../rules/types.ts';
import { inventFamilies } from './practiceFamilies.ts';
import { inventVisits } from './practiceVisits.ts';
import { seededRandom } from './random.ts';
import { DEFAULT_SETTINGS, type Settings } from '../rules/settings.ts';

const SEED = 2027;

interface Practice {
  families: Family[];
  visits: Visit[];
  settings: Settings;
}

/** An invented name, so the practice pantry feels like a real one. */
const NAME = 'Ferncliff Food Pantry';

export function inventPractice(now: Date): Practice {
  const random = seededRandom(SEED);
  const families = inventFamilies(random, toLocalDate(now));
  return {
    families,
    visits: inventVisits(random, families, now),
    settings: { ...DEFAULT_SETTINGS, pantryName: NAME },
  };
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
