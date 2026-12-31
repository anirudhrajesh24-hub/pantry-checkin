import { atNoon } from '../rules/dates.ts';
import type { LocalDate } from '../rules/types.ts';
import type { Words } from './en.ts';
import type { Range } from '../rules/range.ts';

/** "10:42 AM" */
export function formatTime(words: Words, at: string): string {
  return new Date(at).toLocaleTimeString(words.locale, {
    hour: 'numeric',
    minute: '2-digit',
  });
}

/** "Tuesday, January 5" */
export function formatDay(words: Words, date: LocalDate): string {
  return atNoon(date).toLocaleDateString(words.locale, {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });
}

/** "January 1 to January 31, 2027" */
export function formatRange(words: Words, { from, to }: Range): string {
  const write = (date: LocalDate, withYear: boolean) =>
    atNoon(date).toLocaleDateString(words.locale, {
      month: 'long',
      day: 'numeric',
      year: withYear ? 'numeric' : undefined,
    });
  if (from === to) return write(to, true);
  const twoYears = from.slice(0, 4) !== to.slice(0, 4);
  return words.reports.range(write(from, twoYears), write(to, true));
}

/** "January 2027" */
export function formatMonth(words: Words, date: LocalDate): string {
  return atNoon(date).toLocaleDateString(words.locale, {
    month: 'long',
    year: 'numeric',
  });
}
