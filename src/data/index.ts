import {
  type Filled,
  filledNow,
  inventPractice,
  PRACTICE_PIN,
  practiceIsStale,
} from '../demo/practice.ts';
import { PantryDatabase, type WhichPantry } from './database.ts';
import { familyActions } from './families.ts';
import { visitActions } from './visits.ts';
import { settingsActions } from './settings.ts';
import { lockActions } from './lock.ts';
import { importActions } from './imports.ts';
import { stockActions } from './stock.ts';
import { lineActions } from './line.ts';
import { hoursActions } from './hours.ts';
import { copyActions } from './copies.ts';

/**
 * Everything the screens can do with saved data. Screens only ever use this, so a
 * shared database could replace IndexedDB later without touching a single screen.
 */
export function openPantry(which: WhichPantry) {
  const db = new PantryDatabase(which);
  return {
    which,
    ...familyActions(db),
    ...visitActions(db),
    ...settingsActions(db),
    ...lockActions(db),
    ...importActions(db),
    ...copyActions(db, which),
    ...hoursActions(db),
    ...lineActions(db),
    ...stockActions(db),
    /** Deletes this pantry from the device. */
    erase: () => db.delete({ disableAutoOpen: false }),
  };
}

export type Pantry = ReturnType<typeof openPantry>;

/** Clears the practice pantry and fills it again. It can't touch the real one. */
export async function startPracticeOver(now: Date): Promise<void> {
  const db = new PantryDatabase('practice');
  const { families, visits, settings } = inventPractice(now);
  await db.transaction('rw', db.tables, async () => {
    await Promise.all(db.tables.map((table) => table.clear()));
    await db.families.bulkAdd(families);
    await db.visits.bulkAdd(visits);
    await db.saved.put({ key: 'filled', value: filledNow(now) });
    await settingsActions(db).saveSettings(settings);
  });
  await lockActions(db).setLock(PRACTICE_PIN);
  db.close();
}

/** Opens the practice pantry, filling it first if it is new or its dates are old. */
export async function openPractice(now: Date): Promise<Pantry> {
  const db = new PantryDatabase('practice');
  const filled = (await db.saved.get('filled'))?.value as Filled | undefined;
  db.close();
  if (practiceIsStale(filled, now)) await startPracticeOver(now);
  return openPantry('practice');
}

export type { LastImport, UndoneImport } from './imports.ts';
export { type CopyProblem, CopyTrouble, type OpenedCopy } from './copyFile.ts';
export { askToKeepData, isDataKept } from './keep.ts';
