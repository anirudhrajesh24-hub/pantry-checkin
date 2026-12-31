import { atNoon, toLocalDate } from './dates.ts';
import { plainWords } from './search.ts';
import type { LocalDate } from './types.ts';

/** One stretch of helping, from signing in to signing out. */
export interface Shift {
  id: string;
  name: string;
  /** The day it started at the pantry. */
  date: LocalDate;
  start: string;
  /** Null while they are still here, or if they forgot to sign out. */
  end: string | null;
}

export interface PersonHours {
  name: string;
  times: number;
  minutes: number;
}

/** Whole minutes. Someone who has not signed out has none yet, because we can't know. */
export function minutesOf({ start, end }: Shift): number {
  return end ? Math.round((Date.parse(end) - Date.parse(start)) / 60_000) : 0;
}

/** So "Rosa Vega" and "rosa  vega" are one person. */
export const samePerson = (a: string, b: string) =>
  plainWords(a).join(' ') === plainWords(b).join(' ');

export function hoursByPerson(shifts: Shift[]): PersonHours[] {
  const people: PersonHours[] = [];
  for (const shift of shifts) {
    if (!shift.end) continue;
    let person = people.find(({ name }) => samePerson(name, shift.name));
    if (!person) {
      person = { name: shift.name, times: 0, minutes: 0 };
      people.push(person);
    }
    person.times += 1;
    person.minutes += minutesOf(shift);
  }
  return people.toSorted((a, b) => a.name.localeCompare(b.name));
}

/** The moment someone left, from a time like "15:30". Null if that is before they came. */
export function endAt(shift: Shift, clock: string): Date | null {
  const [hour = Number.NaN, minute = Number.NaN] = clock.split(':').map(Number);
  const end = atNoon(shift.date);
  end.setHours(hour, minute, 0, 0);
  const isRight = end > new Date(shift.start) && toLocalDate(end) === shift.date;
  return isRight ? end : null;
}
