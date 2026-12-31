import { monthOf, weekOf } from './dates.ts';
import type { LocalDate, Visit } from './types.ts';

export const VISIT_LIMITS = ['day', 'week', 'twiceMonth', 'month', 'none'] as const;
export type VisitLimit = (typeof VISIT_LIMITS)[number];

type Span = { from: LocalDate; to: LocalDate };

const RULES: Record<VisitLimit, { visits: number; span: (today: LocalDate) => Span }> = {
  day: { visits: 1, span: (today) => ({ from: today, to: today }) },
  week: { visits: 1, span: weekOf },
  twiceMonth: { visits: 2, span: monthOf },
  month: { visits: 1, span: monthOf },
  none: { visits: Infinity, span: (today) => ({ from: today, to: today }) },
};

/** The days that matter for the limit, so we only load those visits. */
export function limitSpan(limit: VisitLimit, today: LocalDate): Span {
  return RULES[limit].span(today);
}

/**
 * Says when the family last came if one more visit today would go over the limit.
 * Returns null when they are fine to check in.
 */
export function alreadyCame(
  limit: VisitLimit,
  today: LocalDate,
  visits: Visit[],
): LocalDate | null {
  const rule = RULES[limit];
  const { from, to } = rule.span(today);
  const dates = visits
    .filter((visit) => !visit.undoneAt && visit.date >= from && visit.date <= to)
    .map((visit) => visit.date)
    .toSorted();
  return dates.length >= rule.visits ? (dates.at(-1) ?? null) : null;
}
