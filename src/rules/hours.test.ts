import { expect, test } from 'vitest';
import { endAt, hoursByPerson, minutesOf, type Shift } from './hours.ts';

function shift(name: string, date: string, from: string, to: string | null): Shift {
  const at = (clock: string) => new Date(`${date}T${clock}:00`).toISOString();
  return { id: `${name} ${date}`, name, date, start: at(from), end: to && at(to) };
}

test('hours add up for each person, however they typed their name', () => {
  const shifts = [
    shift('Rosa Vega', '2027-01-05', '09:00', '12:30'),
    shift('rosa  vega', '2027-01-07', '10:00', '11:15'),
    shift('Ámbar Lee', '2027-01-07', '10:00', '12:00'),
  ];
  expect(hoursByPerson(shifts)).toEqual([
    { name: 'Ámbar Lee', times: 1, minutes: 120 },
    { name: 'Rosa Vega', times: 2, minutes: 285 },
  ]);
});

test('someone who has not signed out has no hours yet', () => {
  const open = shift('Rosa Vega', '2027-01-05', '09:00', null);
  expect(minutesOf(open)).toBe(0);
  expect(hoursByPerson([open])).toEqual([]);
});

test('the time someone left has to be after they came', () => {
  const open = shift('Rosa Vega', '2027-01-05', '09:00', null);
  expect(endAt(open, '12:30')).toEqual(new Date(2027, 0, 5, 12, 30));
  expect(endAt(open, '08:59')).toBeNull();
  expect(endAt(open, '')).toBeNull();
});

test('hours are right on the day the clocks change', () => {
  // At 2 a.m. on March 14, 2027 it becomes 3 a.m., so this is 3 hours and not 4.
  expect(minutesOf(shift('Rosa Vega', '2027-03-14', '01:00', '05:00'))).toBe(180);
});
