import { inventPractice, practiceIsStale } from '../demo/practice.ts';
import { PantryDatabase, type WhichPantry } from './database.ts';
import { familyActions } from './families.ts';
import { visitActions } from './visits.ts';
import { settingsActions } from './settings.ts';
import { lockActions } from './lock.ts';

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
    /** Deletes this pantry from the device. */
    erase: () => db.delete({ disableAutoOpen: false }),
  };
}

export type Pantry = ReturnType<typeof openPantry>;

/** Clears the practice pantry and fills it again. It can't touch the real one. */
export async function startPracticeOver(now: Date): Promise<void> {
  const db = new PantryDatabase('practice');
  const { families, visits, settings } = inventPractice(now);
  await db.transaction('rw', db.families, db.visits, db.saved, async () => {
    await Promise.all([db.families.clear(), db.visits.clear(), db.saved.clear()]);
    await db.families.bulkAdd(families);
    await db.visits.bulkAdd(visits);
    await db.saved.put({ key: 'filledAt', value: now.toISOString() });
    await settingsActions(db).saveSettings(settings);
  });
  db.close();
}

/** Opens the practice pantry, filling it first if it is new or its dates are old. */
export async function openPractice(now: Date): Promise<Pantry> {
  const db = new PantryDatabase('practice');
  const filledAt = await db.saved.get('filledAt');
  db.close();
  if (practiceIsStale(filledAt?.value, now)) await startPracticeOver(now);
  return openPantry('practice');
}
