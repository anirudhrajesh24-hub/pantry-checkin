import { useEffectEvent, useLayoutEffect } from 'react';

interface Keys {
  onDigit: (digit: string) => void;
  onBack: () => void;
  onClear: () => void;
}

/**
 * Listens to the whole page, so a real keyboard or a USB scanner works without
 * clicking anything first, and a tablet's own keyboard never pops up.
 */
export function useNumberKeys(listening: boolean, keys: Keys) {
  const onKey = useEffectEvent((event: KeyboardEvent) => {
    if (!listening || event.ctrlKey || event.metaKey || event.altKey) return;
    if (/^\d$/.test(event.key)) keys.onDigit(event.key);
    else if (event.key === 'Backspace') keys.onBack();
    else if (event.key === 'Escape') keys.onClear();
  });

  // Starts listening before the screen is even painted, and never stops. Adding and
  // removing this as screens change would drop the first digits of a fast scan.
  useLayoutEffect(() => {
    const listener = (event: KeyboardEvent) => onKey(event);
    window.addEventListener('keydown', listener);
    return () => window.removeEventListener('keydown', listener);
  }, []);
}
