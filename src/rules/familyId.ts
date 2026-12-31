export const ID_LENGTH = 4;

export function isFamilyId(text: string): boolean {
  return /^\d{4}$/.test(text);
}

/**
 * Turns what a spreadsheet gives us back into a family number. Spreadsheets often
 * drop the zeros at the front, so 42 becomes 0042. Returns null if it can't be one.
 */
export function toFamilyId(value: string | number): string | null {
  const digits = String(value).trim();
  return /^\d{1,4}$/.test(digits) ? digits.padStart(ID_LENGTH, '0') : null;
}
