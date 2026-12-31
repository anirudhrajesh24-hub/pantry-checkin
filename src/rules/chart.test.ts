import { expect, test } from 'vitest';
import { barsFor, pickLabels } from './chart.ts';
import { daysBetween } from './dates.ts';

const everyDay = (from: string, to: string) =>
  daysBetween(from, to).map((date) => ({ date, visits: 1 }));

test('a month is drawn day by day', () => {
  const { each, bars } = barsFor(everyDay('2027-01-01', '2027-01-31'));
  expect(each).toBe('day');
  expect(bars).toHaveLength(31);
});

test('a year is drawn month by month, and no visit is lost', () => {
  const { each, bars } = barsFor(everyDay('2026-01-15', '2026-12-31'));
  expect(each).toBe('month');
  expect(bars).toHaveLength(12);
  expect(bars[0]).toEqual({ date: '2026-01-15', visits: 17 });
  expect(bars.reduce((sum, bar) => sum + bar.visits, 0)).toBe(351);
});

test('quiet days get no label, and crowded ones take turns', () => {
  const bars = [1, 0, 1, 1, 1].map((visits, day) => ({ date: `day ${day}`, visits }));
  expect(pickLabels(bars, 1)).toEqual([true, false, true, true, true]);
  expect(pickLabels(bars, 2)).toEqual([true, false, true, false, true]);
});
