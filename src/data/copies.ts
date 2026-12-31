import type { CopyContents } from '../rules/copy.ts';
import { DEFAULT_SETTINGS, type Settings } from '../rules/settings.ts';
import { openCopy, writeCopy } from './copyFile.ts';
import type { PantryDatabase, WhichPantry } from './database.ts';

const LAST_COPY = 'lastCopy';

export function copyActions(db: PantryDatabase, which: WhichPantry) {
  return {
    /** Everything in the pantry except the PIN, as a file. */
    makeCopy: async (now: Date, password = ''): Promise<Blob> => {
      const contents = await db.transaction('r', db.tables, async () => ({
        settings: {
          ...DEFAULT_SETTINGS,
          ...((await db.saved.get('settings'))?.value as Settings),
        },
        families: await db.families.toArray(),
        visits: await db.visits.toArray(),
      }));
      const file = await writeCopy({ savedAt: now, which, contents }, password);
      await db.saved.put({ key: LAST_COPY, value: now.toISOString() });
      return file;
    },

    getLastCopy: async (): Promise<Date | null> => {
      const saved = await db.saved.get(LAST_COPY);
      return saved ? new Date(saved.value as string) : null;
    },

    openCopy,

    /** Swaps everything at once, or changes nothing. The PIN here stays the same. */
    bringBack: ({ settings, families, visits }: CopyContents) =>
      db.transaction('rw', db.families, db.visits, db.saved, async () => {
        await Promise.all([db.families.clear(), db.visits.clear()]);
        await db.families.bulkAdd(families);
        await db.visits.bulkAdd(visits);
        await db.saved.put({ key: 'settings', value: settings });
        // It belonged to the families that were just replaced.
        await db.saved.delete('lastImport');
      }),
  };
}
