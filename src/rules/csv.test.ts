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
