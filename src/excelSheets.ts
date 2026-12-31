import type { SheetData } from 'write-excel-file/universal-single-thread';
import type { Cell } from './rules/csv.ts';

export interface Sheet {
  name: string;
  /** The first row is the headings. */
  rows: Cell[][];
  widths: number[];
}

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

export async function writeExcel(sheets: Sheet[]): Promise<Blob> {
  // Loaded only when someone saves an Excel file, so the site itself opens faster.
  const { default: write } = await import('write-excel-file/universal-single-thread');
  return write(
    sheets.map(({ name, rows, widths }) => ({
      sheet: name,
      data: toSheet(rows),
      columns: widths.map((width) => ({ width })),
    })),
  ).toBlob();
}
