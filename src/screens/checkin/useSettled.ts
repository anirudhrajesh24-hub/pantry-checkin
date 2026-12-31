import { useEffect, useState } from 'react';

export const SETTLE_MS = 300;

/**
 * False for a moment after a screen changes. A shaky double tap on the last digit, or
 * the Enter a scanner sends, would otherwise press whatever just appeared there.
 */
export function useSettled(): boolean {
  const [settled, setSettled] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setSettled(true), SETTLE_MS);
    return () => clearTimeout(timer);
  }, []);
  return settled;
}
