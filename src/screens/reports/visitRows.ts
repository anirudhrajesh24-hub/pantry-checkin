import type { Cell } from '../../rules/csv.ts';
import { countPeople, type Family, type Visit } from '../../rules/types.ts';
import { formatTime } from '../../words/format.ts';
import type { Words } from '../../words/index.ts';

/** One row for every visit that counts, oldest first, under a row of headings. */
export function visitRows(words: Words, families: Family[], visits: Visit[]): Cell[][] {
  const names = new Map(families.map((family) => [family.id, family.name]));
  const { columns } = words.reports;
  return [
    Object.values(columns),
    ...visits
      .filter((visit) => !visit.undoneAt)
      .toSorted((a, b) => a.at.localeCompare(b.at))
      .map((visit) => [
        visit.date,
        formatTime(words, visit.at),
        visit.familyId,
        names.get(visit.familyId) ?? '',
        visit.household.adults,
        visit.household.children,
        visit.household.seniors,
        countPeople(visit.household),
        visit.anyway ? words.reports.yes : '',
      ]),
  ];
}
