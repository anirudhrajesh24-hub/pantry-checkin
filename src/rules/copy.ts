import { addDays, isLocalDate } from './dates.ts';
import { isFamilyId } from './familyId.ts';
import type { Settings } from './settings.ts';
import type { Family, Household, LocalDate, Visit } from './types.ts';
import { VISIT_LIMITS } from './visitLimit.ts';

/** Everything in a saved copy. The PIN is left out on purpose. */
export interface CopyContents {
  settings: Settings;
  families: Family[];
  visits: Visit[];
}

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
    typeof value.anyway === 'boolean'
  );
}

function isSettings(value: unknown): value is Settings {
  return (
    isObject(value) &&
    isText(value.pantryName) &&
    VISIT_LIMITS.some((limit) => limit === value.visitLimit)
  );
}

const areDifferent = (ids: string[]) => new Set(ids).size === ids.length;

/** Checks every family and visit, so a bad file is refused before anything changes. */
export function isCopyContents(value: unknown): value is CopyContents {
  if (!isObject(value)) return false;
  const { settings, families, visits } = value;
  return (
    isSettings(settings) &&
    Array.isArray(families) &&
    families.every(isFamily) &&
    areDifferent(families.map(({ id }) => id)) &&
    Array.isArray(visits) &&
    visits.every(isVisit) &&
    areDifferent(visits.map(({ id }) => id))
  );
}

const REMIND_AFTER_DAYS = 7;

/** `since` is the last copy, or the day the pantry was set up if there never was one. */
export function copyIsDue(since: LocalDate, today: LocalDate): boolean {
  return addDays(since, REMIND_AFTER_DAYS) <= today;
}
