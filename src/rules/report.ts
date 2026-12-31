import type { Family, LocalDate, Visit } from './types.ts';

export interface Report {
  /** Every check-in that was not undone. */
  visits: number;
}

export interface ReportInput {
  families: Family[];
  visits: Visit[];
  from: LocalDate;
  to: LocalDate;
}

/** The one place that decides which visits count. */
function countedVisits({ visits, from, to }: ReportInput): Visit[] {
  return visits.filter(
    (visit) => !visit.undoneAt && visit.date >= from && visit.date <= to,
  );
}

export function buildReport(input: ReportInput): Report {
  const visits = countedVisits(input);
  return { visits: visits.length };
}
