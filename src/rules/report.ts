import { daysBetween } from './dates.ts';
import type { Family, Household, LocalDate, Visit } from './types.ts';

export interface Report {
  /** Every check-in that was not undone. */
  visits: number;
  /** Each family counted once. */
  familiesServed: number;
  /** Household sizes added up over every visit. */
  peopleServed: Household;
  /** Each family counted once, with the household size from its latest visit. */
  differentPeople: Household;
  /** Families that joined in these dates. Ones with no join date are left out. */
  newFamilies: number;
  /** One line for every day, including days with no visits. */
  days: DayCount[];
}

export interface DayCount {
  date: LocalDate;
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

function addUp(households: Household[]): Household {
  const total = { adults: 0, children: 0, seniors: 0 };
  for (const household of households) {
    total.adults += household.adults;
    total.children += household.children;
    total.seniors += household.seniors;
  }
  return total;
}

function latestVisits(visits: Visit[]): Visit[] {
  const latest = new Map<string, Visit>();
  for (const visit of visits) {
    const known = latest.get(visit.familyId);
    if (!known || visit.at > known.at) latest.set(visit.familyId, visit);
  }
  return [...latest.values()];
}

function countByDay(visits: Visit[], from: LocalDate, to: LocalDate): DayCount[] {
  const counts = new Map<LocalDate, number>();
  for (const { date } of visits) counts.set(date, (counts.get(date) ?? 0) + 1);
  return daysBetween(from, to).map((date) => ({ date, visits: counts.get(date) ?? 0 }));
}

export function buildReport(input: ReportInput): Report {
  const { families, from, to } = input;
  const visits = countedVisits(input);
  return {
    visits: visits.length,
    familiesServed: new Set(visits.map((visit) => visit.familyId)).size,
    peopleServed: addUp(visits.map((visit) => visit.household)),
    differentPeople: addUp(latestVisits(visits).map((visit) => visit.household)),
    newFamilies: families.filter(
      ({ joinedOn }) => joinedOn !== null && joinedOn >= from && joinedOn <= to,
    ).length,
    days: countByDay(visits, from, to),
  };
}
