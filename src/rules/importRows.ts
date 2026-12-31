import { isLocalDate } from './dates.ts';
import { toFamilyId } from './familyId.ts';
import type { ColumnKind, Columns } from './importColumns.ts';
import { hasText, type Rows } from './importFile.ts';
import { countPeople, type Family, type FamilyDetails, type LocalDate } from './types.ts';

/** Reasons a row can't come in. The person fixes the file or leaves the row out. */
export type RowProblem =
  'noName' | 'noPeople' | 'badCount' | 'badNumber' | 'numberTwice' | 'numberTaken';

/** Things worth knowing about a row that still comes in. */
export type RowNote = 'zerosAdded' | 'countedAsAdults' | 'dateLeftOut' | 'newNumber';

export interface CheckedRow {
  /** The row number the person sees in their spreadsheet. */
  line: number;
  /** Null when the family has no number yet and will get the next one. */
  id: string | null;
  details: FamilyDetails;
  joinedOn: LocalDate | null;
  problems: RowProblem[];
  notes: RowNote[];
}

/** Bigger than any household. A larger number is a phone or a ZIP in the wrong column. */
const MOST_PEOPLE = 30;

/** An empty cell means nobody. Null means it isn't a sensible number of people. */
function toCount(text: string): number | null {
  if (text === '') return 0;
  const number = Number(text);
  return Number.isInteger(number) && number >= 0 && number <= MOST_PEOPLE ? number : null;
}

/** Understands 2026-01-31 and the American 1/31/2026 or 1/31/26. */
export function toJoinDate(text: string): LocalDate | null {
  const parts = /^(\d{1,2})[/-](\d{1,2})[/-](\d{4}|\d{2})\b/.exec(text);
  let date = text.slice(0, 10);
  if (parts) {
    const [, month = '', day = '', year = ''] = parts;
    const fullYear = year.length === 2 ? `20${year}` : year;
    date = `${fullYear}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
  }
  return isLocalDate(date) ? date : null;
}

function checkRow(cell: (kind: ColumnKind) => string, line: number): CheckedRow {
  const problems: RowProblem[] = [];
  const notes: RowNote[] = [];

  const name = [cell('firstName'), cell('name')].filter(Boolean).join(' ');
  if (!name) problems.push('noName');

  const [adults, children, seniors, people] = (
    ['adults', 'children', 'seniors', 'people'] as const
  ).map((kind) => toCount(cell(kind)));
  const household = {
    adults: adults ?? 0,
    children: children ?? 0,
    seniors: seniors ?? 0,
  };
  if ([adults, children, seniors, people].includes(null)) problems.push('badCount');
  else if (countPeople(household) === 0) {
    // Only a total: the ages are unknown, and the preview says how we count them.
    household.adults = people ?? 0;
    if (household.adults > 0) notes.push('countedAsAdults');
    else problems.push('noPeople');
  }

  const id = toFamilyId(cell('id'));
  if (cell('id') === '') notes.push('newNumber');
  else if (id === null || id === '0000') problems.push('badNumber');
  else if (id !== cell('id')) notes.push('zerosAdded');

  const joinedOn = toJoinDate(cell('joinedOn'));
  if (cell('joinedOn') !== '' && !joinedOn) notes.push('dateLeftOut');

  const details = {
    name,
    household,
    phone: cell('phone'),
    address: cell('address'),
    language: cell('language'),
    notes: cell('notes'),
  };
  return { line, id, details, joinedOn, problems, notes };
}

/** Checks every row without saving anything. `rows` starts with the column titles. */
export function checkRows(rows: Rows, columns: Columns, here: Family[]): CheckedRow[] {
  const checked = rows.flatMap((row, at) => {
    if (at === 0 || !hasText(row)) return [];
    const cell = (kind: ColumnKind) => {
      const column = columns[kind];
      return column === undefined ? '' : (row[column] ?? '');
    };
    return checkRow(cell, at + 1);
  });

  const timesUsed = new Map<string, number>();
  for (const { id } of checked) if (id) timesUsed.set(id, (timesUsed.get(id) ?? 0) + 1);
  const taken = new Set(here.map(({ id }) => id));
  for (const { id, problems } of checked) {
    if (!id) continue;
    // Every copy is pointed out, because we can't know which one is right.
    if ((timesUsed.get(id) ?? 0) > 1) problems.push('numberTwice');
    if (taken.has(id)) problems.push('numberTaken');
  }
  return checked;
}
