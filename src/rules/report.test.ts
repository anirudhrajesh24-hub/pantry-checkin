import { describe, expect, test } from 'vitest';
import { buildReport } from './report.ts';
import { makeVisit, undone } from './testData.ts';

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
