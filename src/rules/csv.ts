export type Cell = string | number;

/** Quotes a cell when it holds something that would break the row apart. */
function writeCell(cell: Cell): string {
  const text = String(cell);
  return /[",\r\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

export function writeCsv(rows: Cell[][]): string {
  return rows.map((row) => row.map(writeCell).join(',')).join('\r\n');
}
