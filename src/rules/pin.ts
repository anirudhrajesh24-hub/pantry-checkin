export function isPin(text: string): boolean {
  return /^\d{4,6}$/.test(text);
}

/** Leaves out letters and numbers that look alike on paper, such as O and 0. */
const CODE_LETTERS = 'ABCDEFGHJKMNPQRTUVWXY346789';
const CODE_LENGTH = 12;

/** Something like "K7MP-Q3RT-9XWD", to print and keep in case the PIN is forgotten. */
export function newRecoveryCode(): string {
  let code = '';
  while (code.length < CODE_LENGTH) {
    // Bytes past the last full set of letters would make some letters more likely.
    const [byte = 0] = crypto.getRandomValues(new Uint8Array(1));
    if (byte < 256 - (256 % CODE_LETTERS.length)) {
      code += CODE_LETTERS[byte % CODE_LETTERS.length];
    }
  }
  return code.replace(/(.{4})(?=.)/g, '$1-');
}

/** Forgives small letters, spaces and missing dashes when someone types the code. */
export function tidyRecoveryCode(text: string): string {
  return text.toUpperCase().replace(/[^A-Z0-9]/g, '');
}

const FREE_TRIES = 5;
const FIRST_WAIT_MS = 30_000;
const LONGEST_WAIT_MS = 5 * 60_000;

/** Five tries are free. After that each wrong try doubles the wait, up to 5 minutes. */
export function waitAfter(wrongTries: number): number {
  if (wrongTries < FREE_TRIES) return 0;
  return Math.min(FIRST_WAIT_MS * 2 ** (wrongTries - FREE_TRIES), LONGEST_WAIT_MS);
}
