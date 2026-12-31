import type { Family, Household, LocalDate, Visit } from './types.ts';

export interface Report {
  /** Every check-in that was not undone. */
  visits: number;
  /** Each family counted once. */
  familiesServed: number;
  /** Household sizes added up over every visit. */
  peopleServed: Household;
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

function addUp(households: Household[]): Household {
  const total = { adults: 0, children: 0, seniors: 0 };
  for (const household of households) {
    total.adults += household.adults;
    total.children += household.children;
    total.seniors += household.seniors;
  }
  return total;
}

export function buildReport(input: ReportInput): Report {
  const visits = countedVisits(input);
  return {
    visits: visits.length,
    familiesServed: new Set(visits.map((visit) => visit.familyId)).size,
    peopleServed: addUp(visits.map((visit) => visit.household)),
  };
}
