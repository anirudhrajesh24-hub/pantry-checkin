import type { Pantry } from '../../data/index.ts';
import { toLocalDate } from '../../rules/dates.ts';

/** Dated, so a folder full of copies sorts itself by day. */
export function copyFileName(which: Pantry['which'], now: Date): string {
  const kind = which === 'practice' ? 'practice-pantry' : 'pantry-checkin';
  return `${kind}-copy-${toLocalDate(now)}.json`;
}
