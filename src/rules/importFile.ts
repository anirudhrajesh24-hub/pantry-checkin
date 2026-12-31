import Papa from 'papaparse';
import type { CellValue } from 'read-excel-file/universal-single-thread';

/** A list as plain text, one row at a time, with the column titles first. */
export type Rows = string[][];

/** Our own files write 0042 as ="0042" so spreadsheets keep the zeros. */
const tidyCell = (cell: string) => cell.replace(/^="(.*)"$/, '$1').trim();

export const hasText = (row: string[]) => row.some((cell) => cell !== '');

/** Excel on Windows often saves CSV files in an older alphabet, which garbles é and ñ. */
function decode(bytes: ArrayBuffer): string {
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
  } catch {
    return new TextDecoder('windows-1252').decode(bytes);
  }
}

export function readCsv(bytes: ArrayBuffer): Rows {
  const { data } = Papa.parse<string[]>(decode(bytes));
  return data.map((row) => row.map(tidyCell));
}

/** Why a file could not be read. The screen turns this into words. */
export type FileProblem = 'oldExcel' | 'unreadable' | 'empty';

export class FileTrouble extends Error {
  readonly problem: FileProblem;
  constructor(problem: FileProblem) {
    super(problem);
    this.problem = problem;
  }
}

function writeExcelCell(cell: CellValue | null): string {
  if (cell === null) return '';
  // Excel dates have no time zone. They arrive as midnight in UTC, so read them there.
  if (cell instanceof Date) return cell.toISOString().slice(0, 10);
  return String(cell).trim();
}

/** Every .xlsx file is really a zip file, and those start with the letters PK. */
const isZip = (bytes: ArrayBuffer) => new DataView(bytes).getUint16(0) === 0x504b;

export async function readList(file: File): Promise<Rows> {
  const bytes = await file.arrayBuffer();
  if (bytes.byteLength < 2) throw new FileTrouble('empty');
  const name = file.name.toLowerCase();
  let rows: Rows;
  if (isZip(bytes)) {
    try {
      // Loaded only now, because check-in never needs it.
      const { readSheet } = await import('read-excel-file/universal-single-thread');
      const sheet = await readSheet(bytes);
      rows = sheet.map((row) => row.map(writeExcelCell));
    } catch {
      throw new FileTrouble('unreadable');
    }
  } else if (name.endsWith('.xls')) throw new FileTrouble('oldExcel');
  else if (name.endsWith('.csv') || name.endsWith('.txt')) rows = readCsv(bytes);
  else throw new FileTrouble('unreadable');
  // The first row is the column titles, so a list needs at least two.
  if (rows.filter(hasText).length < 2) throw new FileTrouble('empty');
  // Blank rows further down stay, so row numbers match what the person sees.
  return rows.slice(rows.findIndex(hasText));
}
