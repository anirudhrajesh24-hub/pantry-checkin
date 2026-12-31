import writeExcelFile from 'write-excel-file/universal-single-thread';
import { expect, test } from 'vitest';
import { type FileTrouble, readCsv, readList } from './importFile.ts';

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

test('an Excel file keeps 0042 as text and reads dates as days', async () => {
  const blob = await writeExcelFile([
    [{ value: 'ID' }, { value: 'Name' }, { value: 'Joined' }, { value: 'Adults' }],
    [
      { value: '0042', type: String },
      { value: 'Test Family' },
      { value: new Date(Date.UTC(2026, 0, 31)), type: Date, format: 'mm/dd/yyyy' },
      { value: 2 },
    ],
  ]).toBlob();
  const rows = await readList(new File([blob], 'list.xlsx'));
  expect(rows[1]).toEqual(['0042', 'Test Family', '2026-01-31', '2']);
});

test('files we can not read say why', async () => {
  const problem = (contents: string, name: string) =>
    readList(new File([contents], name)).catch((error: FileTrouble) => error.problem);
  expect(await problem('old Excel file', 'list.xls')).toBe('oldExcel');
  expect(await problem('PK but not really', 'list.xlsx')).toBe('unreadable');
  expect(await problem('a letter', 'letter.docx')).toBe('unreadable');
  expect(await problem('Name,Adults', 'list.csv')).toBe('empty');
});
