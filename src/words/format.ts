import { atNoon } from '../rules/dates.ts';
import type { LocalDate } from '../rules/types.ts';
import type { Words } from './en.ts';
import type { Range } from '../rules/range.ts';
import type { Settings } from '../rules/settings.ts';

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

/** A day of the week, where Sunday is 0. January 3, 2027 was a Sunday. */
export function formatWeekday(
  words: Words,
  day: number,
  weekday: 'long' | 'short' = 'long',
): string {
  return new Date(2027, 0, 3 + day).toLocaleDateString(words.locale, { weekday });
}

/** "Tue, Thu, 10:00 AM to 12:00 PM". Empty when no days are chosen. */
export function formatOpenTimes(words: Words, settings: Settings): string {
  if (settings.openDays.length === 0) return '';
  const days = settings.openDays
    .map((day) => formatWeekday(words, day, 'short'))
    .join(', ');
  const time = (clock: string) => formatTime(words, `2027-01-03T${clock}`);
  return words.openTimes(days, time(settings.opensAt), time(settings.closesAt));
}

/** "10 AM" */
export function formatHour(words: Words, hour: number): string {
  return new Date(2027, 0, 3, hour).toLocaleTimeString(words.locale, { hour: 'numeric' });
}

/** "10:00 AM to 12:00 PM" */
export function formatHours(words: Words, { opensAt, closesAt }: Settings): string {
  const time = (clock: string) => formatTime(words, `2027-01-03T${clock}`);
  return words.flyer.hours(time(opensAt), time(closesAt));
}

/** "Tue, Jan 5" */
export function formatShortDay(words: Words, date: LocalDate): string {
  return atNoon(date).toLocaleDateString(words.locale, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
}
