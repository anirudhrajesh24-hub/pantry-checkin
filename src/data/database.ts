import { Dexie, type EntityTable } from 'dexie';
import type { Shift } from '../rules/hours.ts';
import type { StockItem, StockMove } from '../rules/stock.ts';
import type { Family, Visit } from '../rules/types.ts';

/**
 * The names are long on purpose. Every site at the same web address shares one
 * storage area, so a short name could clash with somebody else's project.
 */
const NAMES = {
  real: 'pantry-checkin-pantry',
  // A whole separate database, so practice families can never mix with real ones.
  practice: 'pantry-checkin-practice',
} as const;

export type WhichPantry = keyof typeof NAMES;

/** One thing to remember, such as the settings. */
interface Saved {
  key: string;
  value: unknown;
}

export class PantryDatabase extends Dexie {
  families!: EntityTable<Family, 'id'>;
  visits!: EntityTable<Visit, 'id'>;
  saved!: EntityTable<Saved, 'key'>;
  shifts!: EntityTable<Shift, 'id'>;
  items!: EntityTable<StockItem, 'id'>;
  moves!: EntityTable<StockMove, 'id'>;

  constructor(which: WhichPantry) {
    super(NAMES[which]);
    // Only the fields we look things up by are listed. The rest is still saved.
    this.version(1).stores({
      families: 'id, importId',
      visits: 'id, date, [familyId+date]',
      saved: 'key',
    });
    // Pantries that started before the extra tools get these tables added on their own.
    this.version(2).stores({ shifts: 'id, date' });
    this.version(3).stores({ items: 'id', moves: 'id, itemId' });
  }
}
