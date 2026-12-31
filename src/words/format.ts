import { atNoon } from '../rules/dates.ts';
import type { LocalDate } from '../rules/types.ts';
import type { Words } from './en.ts';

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
