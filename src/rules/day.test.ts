import { expect, test } from 'vitest';
import { averageSeconds, familiesByHour } from './day.ts';
import { makeVisit, undone } from './testData.ts';

const at = (hour: number, minute = 0) => ({
  at: new Date(2027, 0, 5, hour, minute).toISOString(),
});
const visit = (changes: Parameters<typeof makeVisit>[2]) =>
  makeVisit('1001', '2027-01-05', changes);

test('families by hour, with quiet hours kept and undone visits left out', () => {
  const visits = [
    visit(at(10)),
    visit(at(10, 59)),
    visit(at(12, 1)),
    visit({ ...at(15), ...undone }),
  ];
  expect(familiesByHour(visits)).toEqual([
    { hour: 10, families: 2 },
    { hour: 11, families: 0 },
    { hour: 12, families: 1 },
  ]);
  expect(familiesByHour([])).toEqual([]);
});

test('the average check-in time', () => {
  const visits = [
    visit({ seconds: 8 }),
    visit({ seconds: 13 }),
    visit({}),
    visit({ seconds: 900 }),
    visit({ seconds: 50, ...undone }),
  ];
  expect(averageSeconds(visits)).toBe(11);
  expect(averageSeconds([visit({})])).toBeNull();
});
