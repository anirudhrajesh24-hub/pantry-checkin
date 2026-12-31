import { describe, expect, test } from 'vitest';
import { buildReport } from './report.ts';
import { makeFamily, makeVisit, people, undone } from './testData.ts';

const january = { families: [], from: '2027-01-01', to: '2027-01-31' };

describe('visits', () => {
  test('count both the first and last day', () => {
    const visits = [
      makeVisit('1001', '2026-12-31'),
      makeVisit('1001', '2027-01-01'),
      makeVisit('1001', '2027-01-31'),
      makeVisit('1001', '2027-02-01'),
    ];
    expect(buildReport({ ...january, visits }).visits).toBe(2);
  });

  test('leave out undone ones', () => {
    const visits = [makeVisit('1001', '2027-01-05', undone)];
    expect(buildReport({ ...january, visits }).visits).toBe(0);
  });
});

describe('families and people served', () => {
  test('a family that came twice is one family, but its people count twice', () => {
    const visits = [
      makeVisit('1001', '2027-01-05', { household: people(2, 1) }),
      makeVisit('1001', '2027-01-12', { household: people(2, 2, 1) }),
    ];
    const report = buildReport({ ...january, visits });
    expect(report.familiesServed).toBe(1);
    expect(report.peopleServed).toEqual(people(4, 3, 1));
  });
});

test('different people uses the latest visit, whatever order visits arrive in', () => {
  const visits = [
    makeVisit('1001', '2027-01-12', { household: people(2, 2) }),
    makeVisit('1001', '2027-01-05', { household: people(2, 1) }),
    makeVisit('1001', '2027-01-19', { household: people(9), ...undone }),
  ];
  expect(buildReport({ ...january, visits }).differentPeople).toEqual(people(2, 2));
});

test('new families are the ones with a join date in these dates', () => {
  const families = [
    makeFamily('1001', { joinedOn: '2027-01-01' }),
    makeFamily('1002', { joinedOn: '2027-01-31', notComing: true }),
    makeFamily('1003', { joinedOn: '2026-12-31' }),
    makeFamily('1004', { joinedOn: null, importId: 'a list with no join dates' }),
  ];
  expect(buildReport({ ...january, families, visits: [] }).newFamilies).toBe(2);
});

test('visits by day lists quiet days too', () => {
  const visits = [makeVisit('1001', '2027-01-05'), makeVisit('1002', '2027-01-05')];
  const { days } = buildReport({
    families: [],
    visits,
    from: '2027-01-04',
    to: '2027-01-06',
  });
  expect(days).toEqual([
    { date: '2027-01-04', visits: 0 },
    { date: '2027-01-05', visits: 2 },
    { date: '2027-01-06', visits: 0 },
  ]);
});
