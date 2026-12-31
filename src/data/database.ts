import { Dexie, type EntityTable } from 'dexie';
import type { Family, Visit } from '../rules/types.ts';

/**
 * The names are long on purpose. Every site at the same web address shares one
 * storage area, so a short name could clash with somebody else's project.
 */
const NAMES = { real: 'pantry-checkin-pantry' } as const;

export type WhichPantry = keyof typeof NAMES;

export class PantryDatabase extends Dexie {
  families!: EntityTable<Family, 'id'>;
  visits!: EntityTable<Visit, 'id'>;

  constructor(which: WhichPantry) {
    super(NAMES[which]);
    // Only the fields we look things up by are listed. The rest is still saved.
    this.version(1).stores({
      families: 'id, importId',
      visits: 'id, date, [familyId+date]',
    });
  }
}
