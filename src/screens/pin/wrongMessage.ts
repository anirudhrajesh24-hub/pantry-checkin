import type { Words } from '../../words/index.ts';

/** Says to try again, or how long to wait after too many wrong tries. */
export function wrongMessage({ pin, locale }: Words, waitUntil: Date | null): string {
  if (!waitUntil) return pin.wrong;
  // With seconds, because the first wait is only half a minute.
  return pin.wait(waitUntil.toLocaleTimeString(locale));
}
