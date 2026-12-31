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
function plainWords(text: string): string[] {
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

/** Matches the start of any part of the name. Last names come first. */
export function searchFamilies(families: Family[], text: string): Family[] {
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
