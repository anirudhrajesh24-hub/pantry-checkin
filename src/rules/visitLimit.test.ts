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
