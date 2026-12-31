import { PantryDatabase, type WhichPantry } from './database.ts';
import { familyActions } from './families.ts';
import { visitActions } from './visits.ts';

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
    /** Deletes this pantry from the device. */
    erase: () => db.delete({ disableAutoOpen: false }),
  };
}

export type Pantry = ReturnType<typeof openPantry>;
