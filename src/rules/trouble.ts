export type TroubleKind = 'full' | 'noStorage' | 'unknown';

/** Browsers and Dexie wrap errors in each other, so look all the way down. */
function namesIn(error: unknown): string[] {
  const names: string[] = [];
  let at = error;
  while (at instanceof Object && names.length < 5) {
    if ('name' in at) names.push(String(at.name));
    at = 'inner' in at ? at.inner : 'cause' in at ? at.cause : null;
  }
  return names;
}

const NO_STORAGE = [
  'OpenFailedError',
  'MissingAPIError',
  'InvalidStateError',
  'SecurityError',
];

/** What went wrong, as far as it helps a person decide what to do. */
export function kindOfTrouble(error: unknown): TroubleKind {
  const names = namesIn(error);
  if (names.includes('QuotaExceededError')) return 'full';
  return names.some((name) => NO_STORAGE.includes(name)) ? 'noStorage' : 'unknown';
}
