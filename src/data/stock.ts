import { toLocalDate } from '../rules/dates.ts';
import { countStock, type Counted, type StockItem } from '../rules/stock.ts';
import type { PantryDatabase } from './database.ts';

export function stockActions(db: PantryDatabase) {
  const addMove = async (itemId: string, change: number, now: Date) => {
    const id = crypto.randomUUID();
    const at = now.toISOString();
    await db.moves.add({ id, itemId, date: toLocalDate(now), at, change });
    return id;
  };

  return {
    listStock: (): Promise<Counted[]> =>
      db.transaction('r', db.items, db.moves, async () =>
        countStock(await db.items.toArray(), await db.moves.toArray()),
      ),

    /** The amount already on the shelf is saved as the first of it coming in. */
    addItem: (details: Omit<StockItem, 'id'>, amount: number, now: Date) =>
      db.transaction('rw', db.items, db.moves, async () => {
        const id = crypto.randomUUID();
        await db.items.add({ ...details, id });
        if (amount > 0) await addMove(id, amount, now);
      }),

    changeItem: async (id: string, details: Omit<StockItem, 'id'>) => {
      await db.items.update(id, details);
    },

    /** Gives back the move's id, so it can be undone. */
    moveStock: addMove,

    undoMove: (id: string) => db.moves.delete(id),

    /** Newest first. */
    listMoves: async (itemId: string) => {
      const moves = await db.moves.where('itemId').equals(itemId).toArray();
      return moves.toSorted((a, b) => b.at.localeCompare(a.at));
    },

    /** Takes the item and everything about it away for good. */
    removeItem: (id: string) =>
      db.transaction('rw', db.items, db.moves, async () => {
        await db.items.delete(id);
        await db.moves.where('itemId').equals(id).delete();
      }),
  };
}
