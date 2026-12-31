import { addDays, atNoon } from './dates.ts';
import type { LocalDate } from './types.ts';

/** The next days the pantry is open, starting with `today`. Sunday is 0. */
export function upcomingDays(
  openDays: number[],
  today: LocalDate,
  count: number,
): LocalDate[] {
  const days: LocalDate[] = [];
  if (openDays.length === 0) return days;
  for (let day = today; days.length < count; day = addDays(day, 1)) {
    if (openDays.includes(atNoon(day).getDay())) days.push(day);
  }
  return days;
}
