import { isFamilyId } from './familyId.ts';

export type Cell = string | number;

/**
 * A spreadsheet runs text that starts with one of these as a formula, so a name such as
 * "=cmd" could do harm on the computer that opens the file. The mark in front stops it.
 */
const COULD_BE_A_FORMULA = /^[=+\-@\t\r]/;

function safeText(cell: Cell): string {
  if (typeof cell === 'number') return String(cell);
  // Without this, a spreadsheet would turn the family number 0042 into 42.
  if (isFamilyId(cell)) return `="${cell}"`;
  return COULD_BE_A_FORMULA.test(cell) ? `'${cell}` : cell;
}

/** Quotes a cell when it holds something that would break the row apart. */
function writeCell(cell: Cell): string {
  const text = safeText(cell);
  return /[",\r\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

export function writeCsv(rows: Cell[][]): string {
  return rows.map((row) => row.map(writeCell).join(',')).join('\r\n');
}
