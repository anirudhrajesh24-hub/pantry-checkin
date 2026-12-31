/**
 * Where one age group ends and the next begins. Some food banks draw these
 * lines somewhere else, so they are kept here and nowhere else.
 */
export const AGE_GROUPS = {
  children: { from: 0, to: 17 },
  adults: { from: 18, to: 59 },
  seniors: { from: 60, to: null },
} as const;

/** Writes an age group the way people say it, such as "0 to 17" or "60 and up". */
export function ageRange(group: keyof typeof AGE_GROUPS): string {
  const { from, to } = AGE_GROUPS[group];
  return to === null ? `${from} and up` : `${from} to ${to}`;
}
