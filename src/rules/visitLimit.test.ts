import { describe, expect, test } from 'vitest';
import type { Visit } from './types.ts';
import { alreadyCame } from './visitLimit.ts';

function visit(date: string, undone = false): Visit {
  return {
    id: date,
    familyId: '1001',
    at: `${date}T15:00:00.000Z`,
    date,
    household: { adults: 1, children: 0, seniors: 0 },
    undoneAt: undone ? `${date}T15:01:00.000Z` : null,
    anyway: false,
  };
}

describe('once a day', () => {
  test('warns the same day and not the next', () => {
    expect(alreadyCame('day', '2027-01-05', [visit('2027-01-05')])).toBe('2027-01-05');
    expect(alreadyCame('day', '2027-01-06', [visit('2027-01-05')])).toBeNull();
  });
});

describe('once a week', () => {
  test('a Tuesday visit warns on Thursday', () => {
    expect(alreadyCame('week', '2027-01-07', [visit('2027-01-05')])).toBe('2027-01-05');
  });

  test('a Saturday visit does not warn on Sunday', () => {
    expect(alreadyCame('week', '2027-01-10', [visit('2027-01-09')])).toBeNull();
  });

  test('an undone visit does not warn', () => {
    expect(alreadyCame('week', '2027-01-07', [visit('2027-01-05', true)])).toBeNull();
  });
});

describe('limits by month', () => {
  test('once a month warns until the month ends', () => {
    expect(alreadyCame('month', '2027-01-31', [visit('2027-01-05')])).toBe('2027-01-05');
    expect(alreadyCame('month', '2027-02-01', [visit('2027-01-31')])).toBeNull();
  });

  test('twice a month warns on the third visit and names the latest one', () => {
    const once = [visit('2027-01-05')];
    const twice = [visit('2027-01-12'), visit('2027-01-05')];
    expect(alreadyCame('twiceMonth', '2027-01-19', once)).toBeNull();
    expect(alreadyCame('twiceMonth', '2027-01-19', twice)).toBe('2027-01-12');
  });
});

test('no limit never warns', () => {
  const many = Array.from({ length: 9 }, () => visit('2027-01-05'));
  expect(alreadyCame('none', '2027-01-05', many)).toBeNull();
});
