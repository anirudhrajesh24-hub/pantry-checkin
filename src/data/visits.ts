import { toLocalDate } from '../rules/dates.ts';
import type { Visit } from '../rules/types.ts';
import type { PantryDatabase } from './database.ts';

import { changeLine } from './line.ts';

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
  /** How long it took, when the number was typed. */
  seconds?: number | undefined;
}

export function visitActions(db: PantryDatabase) {
  return {
    checkIn: ({ visitId, familyId, now, anyway, seconds }: CheckIn): Promise<Visit> =>
      db.transaction('rw', db.families, db.visits, db.saved, async () => {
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
          ...(seconds !== undefined && { seconds }),
        };
        await db.visits.add(visit);
        await changeLine(db, visit.date, -1);
        return visit;
      }),

    /** Keeps the visit but marks it, so it is never counted and never lost. */
    undoVisit: (visitId: string, now: Date) =>
      db.transaction('rw', db.visits, db.saved, async () => {
        await db.visits.update(visitId, { undoneAt: now.toISOString() });
        // They were checked in by mistake, so whoever is next is still waiting.
        await changeLine(db, toLocalDate(now), 1);
      }),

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
