import { addDays, monthOf, weekOf } from './dates.ts';
import type { LocalDate } from './types.ts';

export const RANGE_NAMES = ['today', 'week', 'month', 'lastMonth'] as const;
export type RangeName = (typeof RANGE_NAMES)[number];

export interface Range {
  from: LocalDate;
  to: LocalDate;
}

/** Stops at today, so a report never seems to say nobody came on days still ahead. */
export function rangeFor(name: RangeName, today: LocalDate): Range {
  const thisMonth = monthOf(today);
  switch (name) {
    case 'today':
      return { from: today, to: today };
    case 'week':
      return { from: weekOf(today).from, to: today };
    case 'month':
      return { from: thisMonth.from, to: today };
    case 'lastMonth':
      return monthOf(addDays(thisMonth.from, -1));
  }
}
