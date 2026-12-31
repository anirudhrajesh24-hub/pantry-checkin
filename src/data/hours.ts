import { toLocalDate } from '../rules/dates.ts';
import { samePerson, type Shift } from '../rules/hours.ts';
import type { PantryDatabase } from './database.ts';

export function hoursActions(db: PantryDatabase) {
  return {
    /** False if this person is already signed in, so two presses count once. */
    signIn: (name: string, now: Date): Promise<boolean> =>
      db.transaction('rw', db.shifts, async () => {
        const date = toLocalDate(now);
        const today = await db.shifts.where('date').equals(date).toArray();
        if (today.some((shift) => !shift.end && samePerson(shift.name, name))) {
          return false;
        }
        const start = now.toISOString();
        await db.shifts.add({ id: crypto.randomUUID(), name, date, start, end: null });
        return true;
      }),

    signOut: async (id: string, when: Date) => {
      await db.shifts.update(id, { end: when.toISOString() });
    },

    undoSignOut: async (id: string) => {
      await db.shifts.update(id, { end: null });
    },

    listShifts: (from: string, to: string): Promise<Shift[]> =>
      db.shifts.where('date').between(from, to, true, true).toArray(),

    /** People who left without signing out on a day before this one. */
    listForgotten: (today: string): Promise<Shift[]> =>
      db.shifts
        .where('date')
        .below(today)
        .filter((shift) => !shift.end)
        .toArray(),
  };
}
