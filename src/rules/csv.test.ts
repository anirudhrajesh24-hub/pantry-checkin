import { expect, test } from 'vitest';
import { writeCsv } from './csv.ts';

test('commas, quotes and new lines stay inside their cell', () => {
  const csv = writeCsv([
    ['Name', 'People'],
    ['Wells, Dana', 3],
    ['the "big" family\nupstairs', 9],
  ]);
  expect(csv).toBe('Name,People\r\n"Wells, Dana",3\r\n"the ""big"" family\nupstairs",9');
});

test('typed text can never run as a formula', () => {
  for (const name of ['=1+1', '+1 610', '-Dana', '@sum', '\t=1']) {
    expect(writeCsv([[name]])).toMatch(/^"?'/);
  }
  expect(writeCsv([['Dana =1']])).toBe('Dana =1');
  expect(writeCsv([[-3]])).toBe('-3');
});

test('family numbers keep the zeros in front', () => {
  expect(writeCsv([['0042']])).toBe('"=""0042"""');
});
