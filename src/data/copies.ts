import { type CopyContents, copyIsDue } from '../rules/copy.ts';
import { toLocalDate } from '../rules/dates.ts';
import type { LocalDate } from '../rules/types.ts';
import { DEFAULT_SETTINGS, type Settings } from '../rules/settings.ts';
import { openCopy, writeCopy } from './copyFile.ts';
import type { PantryDatabase, WhichPantry } from './database.ts';
import { SET_UP_AT } from './settings.ts';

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
        shifts: await db.shifts.toArray(),
        items: await db.items.toArray(),
        moves: await db.moves.toArray(),
      }));
      const file = await writeCopy({ savedAt: now, which, contents }, password);
      await db.saved.put({ key: LAST_COPY, value: now.toISOString() });
      return file;
    },

    getLastCopy: async (): Promise<Date | null> => {
      const saved = await db.saved.get(LAST_COPY);
      return saved ? new Date(saved.value as string) : null;
    },

    /** Practice families are invented, so losing them doesn't matter. */
    copyIsDue: async (today: LocalDate): Promise<boolean> => {
      if (which === 'practice' || (await db.families.count()) === 0) return false;
      const since = (await db.saved.get(LAST_COPY)) ?? (await db.saved.get(SET_UP_AT));
      return !since || copyIsDue(toLocalDate(new Date(since.value as string)), today);
    },

    openCopy,

    /** Swaps everything at once, or changes nothing. The PIN here stays the same. */
    bringBack: ({ settings, ...lists }: CopyContents) =>
      db.transaction('rw', db.tables, async () => {
        const tables = [db.families, db.visits, db.shifts, db.items, db.moves];
        await Promise.all(tables.map((table) => table.clear()));
        await db.families.bulkAdd(lists.families);
        await db.visits.bulkAdd(lists.visits);
        await db.shifts.bulkAdd(lists.shifts);
        await db.items.bulkAdd(lists.items);
        await db.moves.bulkAdd(lists.moves);
        await db.saved.put({ key: 'settings', value: settings });
        // It belonged to the families that were just replaced.
        await db.saved.delete('lastImport');
      }),
  };
}
