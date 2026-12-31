import type { Cell } from '../../rules/csv.ts';
import { hoursByPerson, minutesOf, type Shift } from '../../rules/hours.ts';
import { formatTime } from '../../words/format.ts';
import type { Words } from '../../words/index.ts';

/** Hours as a number, such as 2.25, so a spreadsheet can add them up. */
const toHours = (minutes: number) => Math.round((minutes / 60) * 100) / 100;

export function hoursRows(words: Words, shifts: Shift[]) {
  const { person, times, hours, signIn, signOut } = words.hours;
  const totals: Cell[][] = [
    [person, times, hours],
    ...hoursByPerson(shifts).map((each) => [
      each.name,
      each.times,
      toHours(each.minutes),
    ]),
  ];
  const everyTime: Cell[][] = [
    [words.reports.columns.date, person, signIn, signOut, hours],
    ...shifts
      .toSorted((a, b) => a.start.localeCompare(b.start))
      .map((shift) => [
        shift.date,
        shift.name,
        formatTime(words, shift.start),
        shift.end ? formatTime(words, shift.end) : '',
        shift.end ? toHours(minutesOf(shift)) : '',
      ]),
  ];
  return { totals, everyTime };
}
