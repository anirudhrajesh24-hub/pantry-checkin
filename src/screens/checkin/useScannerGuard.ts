import { useEffect } from 'react';
import { SETTLE_MS } from './useSettled.ts';

/**
 * A USB scanner types a card's 4 digits and then Enter, much faster than a person can.
 * That Enter must never press a button, because nobody has read the name yet. This also
 * covers someone scanning the next card while a family is still on the screen.
 */
export function useScannerGuard() {
  useEffect(() => {
    let lastDigitAt = -Infinity;
    const guard = (event: KeyboardEvent) => {
      if (/^\d$/.test(event.key)) lastDigitAt = event.timeStamp;
      if (event.key === 'Enter' && event.timeStamp - lastDigitAt < SETTLE_MS) {
        event.preventDefault();
        event.stopPropagation();
      }
    };
    // Listens before anything else on the page gets the key.
    window.addEventListener('keydown', guard, { capture: true });
    return () => window.removeEventListener('keydown', guard, { capture: true });
  }, []);
}
