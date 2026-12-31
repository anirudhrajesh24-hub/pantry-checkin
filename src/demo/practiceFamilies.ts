import { addDays } from '../rules/dates.ts';
import type { Family, Household, LocalDate } from '../rules/types.ts';
import { inventAddress, inventName, inventNotes, inventPhone } from './invented.ts';
import type { Random } from './random.ts';

export const PRACTICE_FAMILIES = 300;
/** How far back the practice visits go. About 4 months. */
export const PRACTICE_DAYS = 120;
/** Families who were already members before the first practice visit. */
const LONGTIME_FAMILIES = 220;

/** Mostly small households, some large ones, and many seniors living alone. */
function inventHousehold(random: Random): Household {
  const kind = random.next();
  if (kind < 0.24) {
    return { adults: 0, children: 0, seniors: random.chance(0.7) ? 1 : 2 };
  }
  if (kind < 0.36) return { adults: 1, children: 0, seniors: 0 };
  if (kind < 0.88) {
    return { adults: random.between(1, 2), children: random.between(0, 3), seniors: 0 };
  }
  return {
    adults: random.between(2, 4),
    children: random.between(1, 5),
    seniors: random.between(0, 2),
  };
}

export function inventFamilies(random: Random, today: LocalDate): Family[] {
  const joinDates = Array.from({ length: PRACTICE_FAMILIES }, (_, index) => {
    const daysAgo =
      index < LONGTIME_FAMILIES
        ? random.between(PRACTICE_DAYS + 1, 900)
        : random.between(0, PRACTICE_DAYS);
    return addDays(today, -daysAgo);
  }).toSorted();

  // Numbers go up in the order families joined, as they would at a real pantry.
  return joinDates.map((joinedOn, index) => ({
    id: String(1001 + index),
    ...inventName(random),
    household: inventHousehold(random),
    phone: random.chance(0.88) ? inventPhone(index) : '',
    address: random.chance(0.9) ? inventAddress(random) : '',
    notes: inventNotes(random),
    joinedOn,
    // The first few are used in "Things to try", so they always still come.
    notComing: index > 20 && random.chance(0.05),
    importId: null,
  }));
}
