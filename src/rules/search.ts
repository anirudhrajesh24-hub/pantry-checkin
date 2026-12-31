import type { Family } from './types.ts';

// Letters that are their own character, not a plain letter plus an accent.
const PLAIN: Record<string, string> = {
  ł: 'l',
  ø: 'o',
  đ: 'd',
  ß: 'ss',
  æ: 'ae',
  ı: 'i',
};

/** "Núñez-O'Brien" becomes ["nunez", "obrien"]. */
export function plainWords(text: string): string[] {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Mark}/gu, '')
    .replace(/[łøđßæı]/g, (letter) => PLAIN[letter] ?? letter)
    .replace(/['’.]/g, '')
    .split(/[^\p{Letter}\p{Number}]+/u)
    .filter(Boolean);
}

function matchesName(family: Family, typed: string[]): boolean {
  const name = plainWords(family.name);
  return typed.every((part) => name.some((word) => word.startsWith(part)));
}

/** Only the digits, without the 1 that some people put in front. */
function plainPhone(text: string): string {
  const digits = text.replace(/\D/g, '');
  return digits.length === 11 && digits.startsWith('1') ? digits.slice(1) : digits;
}

/** Fewer digits than this would match half the list. */
const FEWEST_PHONE_DIGITS = 3;

function looksLikePhone(text: string): boolean {
  return /^[\d\s()+.-]+$/.test(text) && plainPhone(text).length >= FEWEST_PHONE_DIGITS;
}

/** All a volunteer ever sees of a phone number. People in line can see the screen. */
export function lastFourOfPhone(family: Family): string {
  return plainPhone(family.phone).slice(-4);
}

/**
 * Looks for a phone number if that is what was typed. Otherwise it matches the start
 * of any part of the name, with last names first.
 */
export function searchFamilies(families: Family[], text: string): Family[] {
  if (looksLikePhone(text)) {
    const digits = plainPhone(text);
    return families
      .filter((family) => plainPhone(family.phone).includes(digits))
      .toSorted((a, b) => a.name.localeCompare(b.name));
  }

  const typed = plainWords(text);
  if (typed.length === 0) return [];

  const rank = (family: Family) => {
    const lastName = plainWords(family.name).at(-1) ?? '';
    const isLastName = typed.some((part) => lastName.startsWith(part));
    return (family.notComing ? 2 : 0) + (isLastName ? 0 : 1);
  };
  return families
    .filter((family) => matchesName(family, typed))
    .toSorted((a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name));
}

/** Shorter than this is probably not a whole phone number. */
const FEWEST_DIGITS_TO_MATCH = 7;

/** Families that might already be this one, because the name or the phone is the same. */
export function findTwins(families: Family[], name: string, phone: string): Family[] {
  const nameKey = plainWords(name).toSorted().join(' ');
  const phoneKey = plainPhone(phone);
  return families.filter(
    (family) =>
      plainWords(family.name).toSorted().join(' ') === nameKey ||
      (phoneKey.length >= FEWEST_DIGITS_TO_MATCH &&
        plainPhone(family.phone) === phoneKey),
  );
}
