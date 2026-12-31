import { monthOf, toLocalDate, weekOf } from '../rules/dates.ts';
import type { Family, Visit } from '../rules/types.ts';
import { inventFamilies } from './practiceFamilies.ts';
import { inventVisits } from './practiceVisits.ts';
import { seededRandom } from './random.ts';
import { DEFAULT_SETTINGS, type Settings } from '../rules/settings.ts';

const SEED = 2027;

/** Shown on screen, so anyone can try the coordinator screens. */
export const PRACTICE_PIN = '1234';

/** Raise this when practice data changes, so devices that practiced before get it too. */
const VERSION = 4;

export interface Filled {
  at: string;
  version: number;
}

export const filledNow = (now: Date): Filled => ({
  at: now.toISOString(),
  version: VERSION,
});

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
    settings: { ...DEFAULT_SETTINGS, pantryName: NAME, openDays: [2, 4] },
  };
}

/**
 * Practice visits are made around the day they were filled in. In a new week or a new
 * month the reports would open empty, so it is time to make them again.
 */
export function practiceIsStale(filled: Filled | undefined, now: Date): boolean {
  if (filled?.version !== VERSION) return true;
  const then = toLocalDate(new Date(filled.at));
  const today = toLocalDate(now);
  return then < weekOf(today).from || then < monthOf(today).from;
}
