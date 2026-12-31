import type { Family, Household, Visit } from './types.ts';

// Small helpers so each test only says what matters to it.

export function people(adults: number, children = 0, seniors = 0): Household {
  return { adults, children, seniors };
}

export function makeFamily(id: string, changes: Partial<Family> = {}): Family {
  return {
    id,
    name: `Test Family ${id}`,
    household: people(1),
    phone: '',
    address: '',
    language: '',
    notes: '',
    joinedOn: null,
    notComing: false,
    importId: null,
    ...changes,
  };
}

export function makeVisit(
  familyId: string,
  date: string,
  changes: Partial<Visit> = {},
): Visit {
  return {
    id: `${familyId} on ${date}`,
    familyId,
    at: `${date}T15:00:00.000Z`,
    date,
    household: people(1),
    undoneAt: null,
    anyway: false,
    ...changes,
  };
}

export const undone = { undoneAt: '2027-01-31T15:00:00.000Z' };
