import { nextFamilyId } from '../rules/familyId.ts';
import type { Family, FamilyDetails, LocalDate } from '../rules/types.ts';
import type { PantryDatabase } from './database.ts';

export class NoNumbersLeft extends Error {}

export function familyActions(db: PantryDatabase) {
  return {
    getFamily: (id: string) => db.families.get(id),

    listFamilies: () => db.families.toArray(),

    /** Past visits keep the household size they were saved with. */
    changeFamily: async (id: string, details: FamilyDetails) => {
      await db.families.update(id, details);
    },

    /** Nothing is deleted. Old reports still need the family. */
    setNotComing: async (id: string, notComing: boolean) => {
      await db.families.update(id, { notComing });
    },

    /** One transaction, so two quick saves can never share a number. */
    addFamily: (details: FamilyDetails, joinedOn: LocalDate) =>
      db.transaction('rw', db.families, async () => {
        const used = await db.families.toCollection().primaryKeys();
        const { id } = nextFamilyId(used);
        if (!id) throw new NoNumbersLeft();
        const family: Family = {
          ...details,
          id,
          joinedOn,
          notComing: false,
          importId: null,
        };
        await db.families.add(family);
        return family;
      }),
  };
}
