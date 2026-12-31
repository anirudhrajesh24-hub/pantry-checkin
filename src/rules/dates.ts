import type { LocalDate } from './types.ts';

const pad = (number: number) => String(number).padStart(2, '0');

/** The day it is right here, right now. Never use toISOString for this: that is UTC. */
export function toLocalDate(moment: Date): LocalDate {
  return `${moment.getFullYear()}-${pad(moment.getMonth() + 1)}-${pad(moment.getDate())}`;
}

/**
 * Noon, so that adding days never slips to the wrong date when the clocks change.
 */
export function atNoon(date: LocalDate): Date {
  const [year = 0, month = 1, day = 1] = date.split('-').map(Number);
  return new Date(year, month - 1, day, 12);
}

export function addDays(date: LocalDate, days: number): LocalDate {
  const moment = atNoon(date);
  moment.setDate(moment.getDate() + days);
  return toLocalDate(moment);
}

/** Weeks run Sunday to Saturday. */
export function weekOf(date: LocalDate): { from: LocalDate; to: LocalDate } {
  const from = addDays(date, -atNoon(date).getDay());
  return { from, to: addDays(from, 6) };
}

export function monthOf(date: LocalDate): { from: LocalDate; to: LocalDate } {
  const moment = atNoon(date);
  const lastDay = new Date(moment.getFullYear(), moment.getMonth() + 1, 0, 12);
  return { from: `${date.slice(0, 7)}-01`, to: toLocalDate(lastDay) };
}

/** Every day from the first to the last, both included. */
export function daysBetween(from: LocalDate, to: LocalDate): LocalDate[] {
  const days: LocalDate[] = [];
  for (let day = from; day <= to; day = addDays(day, 1)) days.push(day);
  return days;
}

/** Checks a date someone typed or a file held, so February 30 is refused. */
export function isLocalDate(text: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(text) && toLocalDate(atNoon(text)) === text;
}
