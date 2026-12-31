import { expect, test } from 'vitest';
import { readCsv } from './importFile.ts';

const bytes = (text: string) => new TextEncoder().encode(text).buffer;

test('a CSV file keeps commas inside quotes and skips blank lines', () => {
  const file = bytes('ID,Name\r\n0042,"Robledo, Ana"\r\n\r\n,\r\n1001,Test Family\r\n');
  expect(readCsv(file)).toEqual([
    ['ID', 'Name'],
    ['0042', 'Robledo, Ana'],
    ['1001', 'Test Family'],
  ]);
});

test('our own CSV files can come back in', () => {
  expect(readCsv(bytes('Number,Name\r\n"=""0042""",Test'))[1]).toEqual(['0042', 'Test']);
});

test('accents survive a file saved by an older Excel', () => {
  const old = new Uint8Array([0x4e, 0xfa, 0xf1, 0x65, 0x7a, 0x2c, 0x32]).buffer;
  expect(readCsv(old)).toEqual([['Núñez', '2']]);
});
