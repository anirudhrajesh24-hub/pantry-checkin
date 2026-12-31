import { expect, test } from 'vitest';
import { upcomingDays } from './upcoming.ts';

test('the next Tuesdays and Thursdays, today included', () => {
  expect(upcomingDays([2, 4], '2027-01-05', 4)).toEqual([
    '2027-01-05',
    '2027-01-07',
    '2027-01-12',
    '2027-01-14',
  ]);
});

test('days stay right when the clocks change on March 14', () => {
  expect(upcomingDays([0], '2027-03-10', 2)).toEqual(['2027-03-14', '2027-03-21']);
});

test('a pantry with no days chosen has none coming up', () => {
  expect(upcomingDays([], '2027-01-05', 4)).toEqual([]);
});
