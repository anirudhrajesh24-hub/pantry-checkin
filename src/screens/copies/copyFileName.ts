import type { Pantry } from '../../data/index.ts';
import { toLocalDate } from '../../rules/dates.ts';

/**
 * Dated, so a folder full of copies sorts itself by day. `before` marks the copy that
 * is saved on its own before another copy takes the place of everything.
 */
export function copyFileName(
  which: Pantry['which'],
  now: Date,
  before?: 'before',
): string {
  const kind = which === 'practice' ? 'practice-pantry' : 'pantry-checkin';
  const when = before ? 'copy-before-replacing' : 'copy';
  return `${kind}-${when}-${toLocalDate(now)}.json`;
}
