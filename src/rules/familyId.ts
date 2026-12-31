export const ID_LENGTH = 4;

export function isFamilyId(text: string): boolean {
  return /^\d{4}$/.test(text);
}

/**
 * Turns what a spreadsheet gives us back into a family number. Spreadsheets often
 * drop the zeros at the front, so 42 becomes 0042. Returns null if it can't be one.
 */
export function toFamilyId(value: string | number): string | null {
  const digits = String(value).trim();
  return /^\d{1,4}$/.test(digits) ? digits.padStart(ID_LENGTH, '0') : null;
}

const FIRST_NEW_ID = 1001;
const LAST_ID = 9999;
const WARN_BELOW = 100;

export interface NextId {
  /** Null when all 9,999 numbers are used. */
  id: string | null;
  /** How many numbers are left, but only once it is worth worrying about. */
  runningLow: number | null;
}

/**
 * Picks the number for a new family. `used` must include families marked
 * "Not coming anymore", because an old card could still be in someone's wallet.
 */
export function nextFamilyId(used: Iterable<string>): NextId {
  const taken = new Set<number>();
  for (const id of used) taken.add(Number(id));
  taken.delete(0);

  const left = LAST_ID - taken.size;
  const runningLow = left < WARN_BELOW ? left : null;

  let highest = 0;
  for (const number of taken) highest = Math.max(highest, number);

  let next = Math.max(highest + 1, FIRST_NEW_ID);
  if (next > LAST_ID) {
    next = 1;
    while (taken.has(next)) next += 1;
  }
  return { id: next > LAST_ID ? null : toFamilyId(next), runningLow };
}
