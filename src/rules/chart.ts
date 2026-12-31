import type { DayCount } from './report.ts';

export interface Bar {
  /** The day, or the first day shown of the month. */
  date: string;
  visits: number;
}

export interface Bars {
  each: 'day' | 'month';
  bars: Bar[];
}

/** About two months. With more days than this, the bars get too thin to read. */
const MOST_DAYS = 62;

export function barsFor(days: DayCount[]): Bars {
  if (days.length <= MOST_DAYS) return { each: 'day', bars: days };
  const months = new Map<string, Bar>();
  for (const { date, visits } of days) {
    const month = months.get(date.slice(0, 7));
    if (month) month.visits += visits;
    else months.set(date.slice(0, 7), { date, visits });
  }
  return { each: 'month', bars: [...months.values()] };
}

/**
 * Labels every bar that has a visit, and skips some only when they would crowd.
 * `apart` is how many places there must be between two labels.
 */
export function pickLabels(values: number[], apart: number): boolean[] {
  let last = -Infinity;
  return values.map((value, place) => {
    if (value === 0 || place - last < apart) return false;
    last = place;
    return true;
  });
}
