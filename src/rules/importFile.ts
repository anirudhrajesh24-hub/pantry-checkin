import Papa from 'papaparse';

/** A list as plain text, one row at a time, with the column titles first. */
export type Rows = string[][];

/** Our own files write 0042 as ="0042" so spreadsheets keep the zeros. */
const tidyCell = (cell: string) => cell.replace(/^="(.*)"$/, '$1').trim();

const hasText = (row: string[]) => row.some((cell) => cell !== '');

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
  return data.map((row) => row.map(tidyCell)).filter(hasText);
}
