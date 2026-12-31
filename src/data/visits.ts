import { toLocalDate } from '../rules/dates.ts';
import type { Visit } from '../rules/types.ts';
import type { PantryDatabase } from './database.ts';

export interface CheckIn {
  /**
   * Made when the family appears on screen, not when the button is pressed. A second
   * press carries the same id, so it can only ever save one visit.
   */
  visitId: string;
  familyId: string;
  now: Date;
  /** True when a volunteer chose "Check in anyway". */
  anyway: boolean;
}

export function visitActions(db: PantryDatabase) {
  return {
    checkIn: ({ visitId, familyId, now, anyway }: CheckIn): Promise<Visit> =>
      db.transaction('rw', db.families, db.visits, async () => {
        const alreadySaved = await db.visits.get(visitId);
        if (alreadySaved) return alreadySaved;

        const family = await db.families.get(familyId);
        if (!family) throw new Error(`No family has the number ${familyId}`);
        const visit: Visit = {
          id: visitId,
          familyId,
          at: now.toISOString(),
          date: toLocalDate(now),
          household: { ...family.household },
          undoneAt: null,
          anyway,
        };
        await db.visits.add(visit);
        return visit;
      }),

    /** Keeps the visit but marks it, so it is never counted and never lost. */
    undoVisit: async (visitId: string, now: Date) => {
      await db.visits.update(visitId, { undoneAt: now.toISOString() });
    },

    /** The newest visit on that day, undone or not. */
    latestVisit: async (date: string) => {
      const visits = await db.visits.where('date').equals(date).sortBy('at');
      return visits.at(-1) ?? null;
    },

    listVisits: (from: string, to: string) =>
      db.visits.where('date').between(from, to, true, true).toArray(),

    /** Uses an index, so it stays quick however many visits there are. */
    listFamilyVisits: (familyId: string, from: string, to: string) =>
      db.visits
        .where('[familyId+date]')
        .between([familyId, from], [familyId, to], true, true)
        .toArray(),
  };
}
