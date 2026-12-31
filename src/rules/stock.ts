import type { LocalDate } from './types.ts';

export interface StockItem {
  id: string;
  name: string;
  /** Below this many, the site says it is running low. 0 means never. */
  lowBelow: number;
}

/** Some of an item coming in, or going out. */
export interface StockMove {
  id: string;
  itemId: string;
  date: LocalDate;
  at: string;
  /** More than 0 came in. Less than 0 went out. */
  change: number;
}

export interface Counted extends StockItem {
  amount: number;
  low: boolean;
}

/** What is left is always added up from every move, so nothing can drift apart. */
export function countStock(items: StockItem[], moves: StockMove[]): Counted[] {
  const amounts = new Map<string, number>();
  for (const { itemId, change } of moves) {
    amounts.set(itemId, (amounts.get(itemId) ?? 0) + change);
  }
  return items
    .map((item) => {
      const amount = amounts.get(item.id) ?? 0;
      return { ...item, amount, low: amount < item.lowBelow };
    })
    .toSorted((a, b) => a.name.localeCompare(b.name));
}

/** A whole number above 0, or null if what was typed is anything else. */
export function readAmount(text: string): number | null {
  const typed = text.trim();
  return /^\d{1,6}$/.test(typed) && Number(typed) > 0 ? Number(typed) : null;
}
