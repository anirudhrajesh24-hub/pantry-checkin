import {
  addDays,
  atNoon,
  daysBetween,
  monthOf,
  toLocalDate,
  weekOf,
} from '../rules/dates.ts';
import type { Family, Household, LocalDate, Visit } from '../rules/types.ts';
import { PRACTICE_DAYS } from './practiceFamilies.ts';
import type { Random } from './random.ts';

/** Has not come this week, so checking them in goes smoothly. */
export const TRY_CHECK_IN = '1001';
/** Mateo Robledo. Has not come this week either, for trying to find a family by name. */
export const TRY_BY_NAME = '1204';
/** Has already come this week, so checking them in shows the warning. */
export const TRY_ALREADY_CAME = '1002';

const TUESDAY = 2;
const THURSDAY = 4;
const HOUR = 60 * 60 * 1000;

/**
 * Every Tuesday and Thursday. When neither has happened yet this week or this month,
 * today counts too, so those reports are never empty.
 */
export function practiceDays(today: LocalDate): LocalDate[] {
  const days = daysBetween(addDays(today, -PRACTICE_DAYS), today).filter((day) =>
    [TUESDAY, THURSDAY].includes(atNoon(day).getDay()),
  );
  const latest = days.at(-1) ?? '';
  const tooOld = latest < weekOf(today).from || latest < monthOf(today).from;
  return tooOld ? [...days, today] : days;
}

/** Two hours in the morning, or up to right now if that is still going on. */
function openHours(day: LocalDate, now: Date): { from: number; to: number } {
  const midnight = atNoon(day).setHours(0);
  const noon = atNoon(day).getTime();
  const to = day === toLocalDate(now) ? Math.min(noon, now.getTime()) : noon;
  return { from: Math.max(midnight, to - 2 * HOUR), to };
}

/** Some families grew during these months, so old visits show a smaller household. */
function sizeOn(day: LocalDate, family: Family, today: LocalDate): Household {
  const { household, id } = family;
  const grew = Number(id) % 12 === 0 && household.children > 0;
  const before = day < addDays(today, -PRACTICE_DAYS / 2);
  return { ...household, children: household.children - (grew && before ? 1 : 0) };
}

export function inventVisits(random: Random, families: Family[], now: Date): Visit[] {
  const today = toLocalDate(now);
  const thisWeek = weekOf(today).from;
  const lastDay = practiceDays(today).at(-1);
  const visits: Visit[] = [];
  let week = '';
  let cameThisWeek = new Set<string>();

  for (const day of practiceDays(today)) {
    if (weekOf(day).from !== week) {
      week = weekOf(day).from;
      // 1002 is added back on the last day.
      const heldBack = [TRY_CHECK_IN, TRY_BY_NAME, TRY_ALREADY_CAME];
      cameThisWeek = new Set(week === thisWeek ? heldBack : []);
    }

    const couldCome = families.filter(
      ({ id, joinedOn, notComing }) =>
        !cameThisWeek.has(id) &&
        joinedOn! <= day &&
        (!notComing || day < addDays(today, -40)),
    );
    const coming = random
      .shuffle(couldCome)
      .slice(0, random.between(40, 58))
      .concat(families.filter(({ id }) => id === TRY_ALREADY_CAME && day === lastDay));

    const { from, to } = openHours(day, now);
    coming.forEach((family, index) => {
      cameThisWeek.add(family.id);
      visits.push({
        id: `practice-${day}-${family.id}`,
        familyId: family.id,
        at: new Date(from + ((to - from) * (index + 0.5)) / coming.length).toISOString(),
        date: day,
        household: sizeOn(day, family, today),
        undoneAt: null,
        anyway: false,
      });
    });
  }
  return visits;
}
