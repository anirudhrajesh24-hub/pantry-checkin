import { nextFamilyId } from '../rules/familyId.ts';
import type { CheckedRow } from '../rules/importRows.ts';
import type { Family } from '../rules/types.ts';
import type { PantryDatabase } from './database.ts';
import { NoNumbersLeft } from './families.ts';

const KEY = 'lastImport';

export interface LastImport {
  id: string;
  /** The file the families came from. */
  fileName: string;
  at: string;
  families: number;
}

export function importActions(db: PantryDatabase) {
  const getLastImport = async () =>
    (await db.saved.get(KEY))?.value as LastImport | undefined;

  return {
    getLastImport,

    /** Everything or nothing: if one family can't be saved, none are. */
    saveImport: (rows: CheckedRow[], fileName: string, now: Date) =>
      db.transaction('rw', db.families, db.saved, async (): Promise<LastImport> => {
        const importId = crypto.randomUUID();
        const used = new Set(await db.families.toCollection().primaryKeys());
        for (const { id } of rows) if (id) used.add(id);

        const families = rows.map(({ id, details, joinedOn }): Family => {
          const number = id ?? nextFamilyId(used).id;
          if (!number) throw new NoNumbersLeft();
          used.add(number);
          return { ...details, id: number, joinedOn, notComing: false, importId };
        });
        await db.families.bulkAdd(families);
        const last = {
          id: importId,
          fileName,
          at: now.toISOString(),
          families: families.length,
        };
        await db.saved.put({ key: KEY, value: last });
        return last;
      }),
  };
}
