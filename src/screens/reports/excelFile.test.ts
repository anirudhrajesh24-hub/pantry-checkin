import readExcelFile from 'read-excel-file/universal-single-thread';
import { expect, test } from 'vitest';
import { buildReport } from '../../rules/report.ts';
import { makeFamily, makeVisit, people } from '../../rules/testData.ts';
import { en } from '../../words/en.ts';
import { excelFile } from './excelFile.ts';

test('Excel gets 0042 as text, and a name can never be a formula', async () => {
  const families = [makeFamily('0042', { name: '=1+1' })];
  const visits = [makeVisit('0042', '2027-01-05', { household: people(2, 1) })];
  const report = buildReport({ families, visits, from: '2027-01-05', to: '2027-01-05' });
  const file = await excelFile(en, { report, families, visits, title: 'January 5' });

  // Read it back with a separate reader, the way Excel would open it.
  const sheets = await readExcelFile(await file.arrayBuffer());
  const cells = sheets.flatMap(({ data }) => data.flat());
  expect(cells).toContain('0042');
  expect(cells).toContain('=1+1');
});
