import type { SheetData } from 'write-excel-file/universal-single-thread';
import type { Cell } from '../../rules/csv.ts';
import type { Report } from '../../rules/report.ts';
import { countPeople, type Family, type Visit } from '../../rules/types.ts';
import type { Words } from '../../words/index.ts';
import { visitRows } from './visitRows.ts';

/**
 * Text is marked as text and numbers as numbers. That keeps 0042 as it is, and Excel
 * never runs a text cell as a formula, whatever it starts with.
 */
function toSheet(rows: Cell[][]): SheetData {
  return rows.map((row, index) =>
    row.map((value) =>
      typeof value === 'number'
        ? { value, type: Number }
        : {
            value,
            type: String,
            fontWeight: index === 0 ? ('bold' as const) : undefined,
          },
    ),
  );
}

interface Contents {
  report: Report;
  families: Family[];
  visits: Visit[];
  title: string;
}

export async function excelFile(words: Words, contents: Contents): Promise<Blob> {
  const { report, families, visits, title } = contents;
  const { reports } = words;
  // Loaded only when someone saves an Excel file, so the site itself opens faster.
  const { default: writeExcel } =
    await import('write-excel-file/universal-single-thread');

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
  const widths = (...sizes: number[]) => sizes.map((width) => ({ width }));

  return writeExcel([
    { data: toSheet(totals), sheet: reports.sheets.totals, columns: widths(24, 10, 80) },
    { data: toSheet(days), sheet: reports.sheets.days, columns: widths(14, 10) },
    {
      data: toSheet(visitRows(words, families, visits)),
      sheet: reports.sheets.visits,
      columns: widths(12, 11, 15, 28, 9, 9, 9, 9, 20),
    },
  ]).toBlob();
}
