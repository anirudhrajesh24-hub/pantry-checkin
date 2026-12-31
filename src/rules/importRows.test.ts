import { expect, test } from 'vitest';
import { checkRows, toJoinDate } from './importRows.ts';
import { makeFamily, people } from './testData.ts';

const columns = { id: 0, name: 1, adults: 2, children: 3, people: 4, joinedOn: 5 };
const titles = ['ID', 'Name', 'Adults', 'Children', 'Size', 'Joined'];
const check = (...rows: string[][]) =>
  checkRows([titles, ...rows], columns, [makeFamily('2000')]);

test('a good row, with the lost zeros put back', () => {
  const [row] = check(['42', 'Test Family', '2', '1', '', '1/5/2026']);
  expect(row).toMatchObject({
    line: 2,
    id: '0042',
    details: { name: 'Test Family', household: people(2, 1) },
    joinedOn: '2026-01-05',
    problems: [],
    notes: ['zerosAdded'],
  });
});

test('a row that can not come in says why', () => {
  const problems = (...row: string[]) => check(row)[0]?.problems;
  expect(problems('1001', '', '1')).toEqual(['noName']);
  expect(problems('1001', 'Test', '0')).toEqual(['noPeople']);
  expect(problems('1001', 'Test', 'two')).toEqual(['badCount']);
  expect(problems('1001', 'Test', '5550100')).toEqual(['badCount']);
  expect(problems('12345', 'Test', '1')).toEqual(['badNumber']);
  expect(problems('2000', 'Test', '1')).toEqual(['numberTaken']);
});

test('a number used twice is pointed out on both rows, even with zeros missing', () => {
  const rows = check(['0042', 'One', '1'], ['42', 'Two', '1'], ['43', 'Three', '1']);
  expect(rows.map(({ problems }) => problems)).toEqual([
    ['numberTwice'],
    ['numberTwice'],
    [],
  ]);
});

test('rows that come in with something to know', () => {
  const [row] = check(['', 'Test', '', '', '4', 'last spring']);
  expect(row).toMatchObject({ id: null, joinedOn: null, problems: [] });
  expect(row?.details.household).toEqual(people(4));
  expect(row?.notes).toEqual(['countedAsAdults', 'newNumber', 'dateLeftOut']);
});

test('dates as people write them', () => {
  expect(toJoinDate('2026-01-31')).toBe('2026-01-31');
  expect(toJoinDate('1/31/26')).toBe('2026-01-31');
  expect(toJoinDate('2/30/2026')).toBeNull();
  expect(toJoinDate('')).toBeNull();
});

test('blank rows are skipped, and row numbers still match the file', () => {
  const rows = check(['1001', 'One', '1'], ['', '', ''], ['1002', 'Two', '1']);
  expect(rows.map(({ line }) => line)).toEqual([2, 4]);
});
