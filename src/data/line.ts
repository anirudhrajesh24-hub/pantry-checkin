import type { LocalDate } from '../rules/types.ts';
import type { PantryDatabase } from './database.ts';

const LINE = 'line';

/** People waiting in line. Yesterday's line means nothing, so it knows its day. */
interface Line {
  date: LocalDate;
  people: number;
}

async function readLine(db: PantryDatabase, today: LocalDate): Promise<Line | null> {
  const line = (await db.saved.get(LINE))?.value as Line | undefined;
  return line?.date === today ? line : null;
}

/** Does nothing on a day when nobody is counting the line. */
export async function changeLine(db: PantryDatabase, today: LocalDate, by: number) {
  const line = await readLine(db, today);
  if (!line) return;
  const people = Math.max(0, line.people + by);
  await db.saved.put({ key: LINE, value: { date: today, people } });
}

export function lineActions(db: PantryDatabase) {
  return {
    countLine: async (today: LocalDate) => (await readLine(db, today))?.people ?? 0,

    /** One person joined the line, or left it. */
    moveLine: (today: LocalDate, by: 1 | -1) =>
      db.transaction('rw', db.saved, async () => {
        if (!(await readLine(db, today))) {
          await db.saved.put({ key: LINE, value: { date: today, people: 0 } });
        }
        await changeLine(db, today, by);
      }),
  };
}
