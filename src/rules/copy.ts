import { addDays, isLocalDate } from './dates.ts';
import { isFamilyId } from './familyId.ts';
import type { Shift } from './hours.ts';
import type { StockItem, StockMove } from './stock.ts';
import type { Settings } from './settings.ts';
import type { Family, Household, LocalDate, Visit } from './types.ts';
import { VISIT_LIMITS } from './visitLimit.ts';

/** Everything in a saved copy. The PIN is left out on purpose. */
export interface CopyContents {
  settings: Settings;
  families: Family[];
  visits: Visit[];
  shifts: Shift[];
  items: StockItem[];
  moves: StockMove[];
}

/** What an older copy may be missing, because it was saved before these existed. */
export const NOT_IN_OLD_COPIES = {
  shifts: [],
  items: [],
  moves: [],
} satisfies Partial<CopyContents>;

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const isText = (value: unknown) => typeof value === 'string';
const isTextOrNull = (value: unknown) => value === null || isText(value);
const isMoment = (value: unknown) => isText(value) && !Number.isNaN(Date.parse(value));
const isDay = (value: unknown) => isText(value) && isLocalDate(value);

function isHousehold(value: unknown): value is Household {
  if (!isObject(value)) return false;
  return [value.adults, value.children, value.seniors].every(
    (number) => Number.isInteger(number) && Number(number) >= 0,
  );
}

function isFamily(value: unknown): value is Family {
  if (!isObject(value)) return false;
  const { id, name, phone, address, language, notes } = value;
  return (
    isText(id) &&
    isFamilyId(id) &&
    [name, phone, address, language, notes].every(isText) &&
    isHousehold(value.household) &&
    (value.joinedOn === null || isDay(value.joinedOn)) &&
    typeof value.notComing === 'boolean' &&
    isTextOrNull(value.importId)
  );
}

function isVisit(value: unknown): value is Visit {
  if (!isObject(value)) return false;
  return (
    isText(value.id) &&
    isText(value.familyId) &&
    isFamilyId(value.familyId) &&
    isMoment(value.at) &&
    isDay(value.date) &&
    isHousehold(value.household) &&
    (value.undoneAt === null || isMoment(value.undoneAt)) &&
    typeof value.anyway === 'boolean' &&
    (value.seconds === undefined || Number(value.seconds) >= 0)
  );
}

function isShift(value: unknown): value is Shift {
  if (!isObject(value)) return false;
  return (
    isText(value.id) &&
    isText(value.name) &&
    isDay(value.date) &&
    isMoment(value.start) &&
    (value.end === null || isMoment(value.end))
  );
}

function isStockItem(value: unknown): value is StockItem {
  if (!isObject(value)) return false;
  return isText(value.id) && isText(value.name) && Number(value.lowBelow) >= 0;
}

function isStockMove(value: unknown): value is StockMove {
  if (!isObject(value)) return false;
  return (
    isText(value.id) &&
    isText(value.itemId) &&
    isDay(value.date) &&
    isMoment(value.at) &&
    Number.isInteger(value.change)
  );
}

function isSettings(value: unknown): value is Settings {
  return (
    isObject(value) &&
    isText(value.pantryName) &&
    VISIT_LIMITS.some((limit) => limit === value.visitLimit)
  );
}

/** A list where everything is the right shape and nothing is there twice. */
function isListOf<T extends { id: string }>(
  value: unknown,
  isRight: (each: unknown) => each is T,
): value is T[] {
  if (!Array.isArray(value) || !value.every(isRight)) return false;
  return new Set(value.map(({ id }) => id)).size === value.length;
}

/** Checks every family and visit, so a bad file is refused before anything changes. */
export function isCopyContents(value: unknown): value is CopyContents {
  if (!isObject(value)) return false;
  const { settings, families, visits, shifts, items, moves } = value;
  return (
    isSettings(settings) &&
    isListOf(families, isFamily) &&
    isListOf(visits, isVisit) &&
    isListOf(shifts, isShift) &&
    isListOf(items, isStockItem) &&
    isListOf(moves, isStockMove)
  );
}

const REMIND_AFTER_DAYS = 7;

/** `since` is the last copy, or the day the pantry was set up if there never was one. */
export function copyIsDue(since: LocalDate, today: LocalDate): boolean {
  return addDays(since, REMIND_AFTER_DAYS) <= today;
}
