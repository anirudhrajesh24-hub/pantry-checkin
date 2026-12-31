import { writeExcel } from '../../excelSheets.ts';
import type { Cell } from '../../rules/csv.ts';
import type { Report } from '../../rules/report.ts';
import { countPeople, type Family, type Visit } from '../../rules/types.ts';
import type { Words } from '../../words/index.ts';
import { visitRows } from './visitRows.ts';

interface Contents {
  report: Report;
  families: Family[];
  visits: Visit[];
  title: string;
}

export async function excelFile(words: Words, contents: Contents): Promise<Blob> {
  const { report, families, visits, title } = contents;
  const { reports } = words;
  const totals: Cell[][] = [
    [title, '', ''],
    [reports.visits.label, report.visits, reports.visits.meaning],
    [reports.familiesServed.label, report.familiesServed, reports.familiesServed.meaning],
    [
      reports.peopleServed.label,
      countPeople(report.peopleServed),
      reports.peopleServed.meaning,
    ],
    [
      reports.differentPeople.label,
      countPeople(report.differentPeople),
      reports.differentPeople.meaning,
    ],
    [reports.newFamilies.label, report.newFamilies, reports.newFamilies.meaning],
  ];
  const { columns } = reports;
  const days: Cell[][] = [
    [columns.date, reports.visits.label],
    ...report.days.map((day) => [day.date, day.visits]),
  ];
  return writeExcel([
    { name: reports.sheets.totals, rows: totals, widths: [24, 10, 80] },
    { name: reports.sheets.days, rows: days, widths: [14, 10] },
    {
      name: reports.sheets.visits,
      rows: visitRows(words, families, visits),
      widths: [12, 11, 15, 28, 9, 9, 9, 9, 20],
    },
  ]);
}
