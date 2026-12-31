import { nextFamilyId } from '../rules/familyId.ts';
import type { Family, LocalDate } from '../rules/types.ts';
import type { PantryDatabase } from './database.ts';

/** What a person fills in. The number and join date are filled in for them. */
export type FamilyDetails = Pick<
  Family,
  'name' | 'household' | 'phone' | 'address' | 'language' | 'notes'
>;

export class NoNumbersLeft extends Error {}

export function familyActions(db: PantryDatabase) {
  return {
    getFamily: (id: string) => db.families.get(id),

    listFamilies: () => db.families.toArray(),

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
