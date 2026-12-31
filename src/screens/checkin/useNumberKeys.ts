import { useEffect, useEffectEvent } from 'react';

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
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    if (/^\d$/.test(event.key)) keys.onDigit(event.key);
    else if (event.key === 'Backspace') keys.onBack();
    else if (event.key === 'Escape') keys.onClear();
  });

  useEffect(() => {
    if (!listening) return;
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [listening]);
}
