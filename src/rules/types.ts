/** A day on the pantry's own calendar, written like "2027-01-05". */
export type LocalDate = string;

export interface Household {
  adults: number;
  children: number;
  seniors: number;
}

export interface Family {
  /** Always 4 digits, and always text, so 0042 stays 0042. */
  id: string;
  name: string;
  household: Household;
  phone: string;
  address: string;
  language: string;
  notes: string;
  /** Empty for families brought in from a list that did not say when they joined. */
  joinedOn: LocalDate | null;
  /** True when the family is marked "Not coming anymore". */
  notComing: boolean;
  /** Which list the family was brought in from, so that list can be undone. */
  importId: string | null;
}

export interface Visit {
  id: string;
  familyId: string;
  /** The exact moment, in UTC. */
  at: string;
  /** The day it was at the pantry. Limits and reports use this, never `at`. */
  date: LocalDate;
  /** Copied from the family at check-in, so later changes never rewrite old reports. */
  household: Household;
  /** An undone visit is kept but never counted. */
  undoneAt: string | null;
  /** True when a volunteer chose "Check in anyway". */
  anyway: boolean;
  /** From the first digit to Check in. Missing if the family was found by name. */
  seconds?: number | undefined;
}

/** What a person fills in. The number and join date are filled in for them. */
export type FamilyDetails = Pick<
  Family,
  'name' | 'household' | 'phone' | 'address' | 'language' | 'notes'
>;

export function countPeople(household: Household): number {
  return household.adults + household.children + household.seniors;
}
