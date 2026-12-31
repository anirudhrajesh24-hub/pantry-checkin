import type { Visit } from './types.ts';

export interface HourCount {
  /** 0 to 23, at the pantry. */
  hour: number;
  families: number;
}

const counted = (visits: Visit[]) => visits.filter((visit) => !visit.undoneAt);

/** From the first hour with a family to the last, with quiet hours in between as 0. */
export function familiesByHour(visits: Visit[]): HourCount[] {
  const hours = counted(visits).map((visit) => new Date(visit.at).getHours());
  if (hours.length === 0) return [];
  const first = Math.min(...hours);
  const last = Math.max(...hours);
  return Array.from({ length: last - first + 1 }, (_, place) => ({
    hour: first + place,
    families: hours.filter((hour) => hour === first + place).length,
  }));
}

/**
 * Longer than this and the volunteer was surely talking with someone or away from the
 * table, which says nothing about how fast checking in is.
 */
export const LONGEST_CHECK_IN_SECONDS = 300;

/** Whole seconds. Null when no visit has a time, such as when all were found by name. */
export function averageSeconds(visits: Visit[]): number | null {
  const times = counted(visits)
    .map((visit) => visit.seconds)
    .filter((seconds) => seconds !== undefined)
    .filter((seconds) => seconds <= LONGEST_CHECK_IN_SECONDS);
  if (times.length === 0) return null;
  return Math.round(times.reduce((sum, seconds) => sum + seconds, 0) / times.length);
}
