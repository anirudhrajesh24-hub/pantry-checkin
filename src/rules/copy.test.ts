import { expect, test } from 'vitest';
import { copyIsDue, isCopyContents } from './copy.ts';
import { DEFAULT_SETTINGS } from './settings.ts';
import { makeFamily, makeVisit } from './testData.ts';

const good = {
  settings: DEFAULT_SETTINGS,
  families: [makeFamily('0042'), makeFamily('1001')],
  visits: [makeVisit('0042', '2027-01-05')],
  shifts: [],
  items: [],
  moves: [],
};

test('a good copy is accepted', () => {
  expect(isCopyContents(good)).toBe(true);
  expect(isCopyContents(JSON.parse(JSON.stringify(good)))).toBe(true);
});

test('a copy with anything wrong in it is refused', () => {
  const [family, other] = good.families;
  const [visit] = good.visits;
  const bad = [
    null,
    {},
    { ...good, settings: { ...good.settings, visitLimit: 'never' } },
    { ...good, families: 'none' },
    { ...good, families: [{ ...family, id: 42 }] },
    { ...good, families: [family, other, family] },
    { ...good, families: [{ ...family, household: { adults: -1 } }] },
    { ...good, visits: [{ ...visit, date: '2027-02-30' }] },
    { ...good, visits: [{ ...visit, at: 'yesterday' }] },
    { ...good, visits: [{ ...visit, seconds: 'fast' }] },
    { ...good, shifts: [{ id: 's1', name: 'Rosa Vega' }] },
    { ...good, items: [{ id: 'i1', lowBelow: 3 }] },
    { ...good, moves: [{ id: 'm1', itemId: 'i1', change: 'some' }] },
  ];
  for (const contents of bad) expect(isCopyContents(contents)).toBe(false);
});

test('a reminder comes when a week has passed', () => {
  expect(copyIsDue('2026-12-30', '2027-01-05')).toBe(false);
  expect(copyIsDue('2026-12-30', '2027-01-06')).toBe(true);
});
