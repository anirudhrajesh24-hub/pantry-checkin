import { expect, test } from 'vitest';
import { buildReport } from './report.ts';
import { makeFamily, makeVisit, people, undone } from './testData.ts';
import { countPeople } from './types.ts';

// We worked these answers out by hand. If this test fails, the code is wrong.

const families = [
  // Grew from 2 adults and 1 child on January 10, after its first visit.
  makeFamily('1001', { household: people(2, 2) }),
  // Stopped coming later, and still counts for January.
  makeFamily('1002', { household: people(0, 0, 1), notComing: true }),
  makeFamily('1003', { household: people(1, 3, 1) }),
];

const visits = [
  makeVisit('1001', '2027-01-05', { household: people(2, 1) }),
  makeVisit('1002', '2027-01-05', { household: people(0, 0, 1) }),
  makeVisit('1003', '2027-01-07', { household: people(1, 3, 1), ...undone }),
  makeVisit('1001', '2027-01-12', { household: people(2, 2) }),
  makeVisit('1003', '2027-01-12', { household: people(1, 3, 1) }),
];

test('January adds up to the answers we worked out by hand', () => {
  const report = buildReport({ families, visits, from: '2027-01-01', to: '2027-01-31' });

  expect(report.visits).toBe(4);
  expect(report.familiesServed).toBe(3);

  expect(report.peopleServed).toEqual(people(5, 6, 2));
  expect(countPeople(report.peopleServed)).toBe(13);

  expect(report.differentPeople).toEqual(people(3, 5, 2));
  expect(countPeople(report.differentPeople)).toBe(10);

  const visitsOn = (date: string) => report.days.find((day) => day.date === date)?.visits;
  expect(visitsOn('2027-01-05')).toBe(2);
  expect(visitsOn('2027-01-07')).toBe(0);
  expect(visitsOn('2027-01-12')).toBe(2);
});
