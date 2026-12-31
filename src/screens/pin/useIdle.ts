import { useEffect, useEffectEvent } from 'react';

const CHECK_EVERY_MS = 5000;

/**
 * Calls `onIdle` once nobody has touched the device for a while. It compares clock times
 * and does not count down, so a tablet that was asleep locks as soon as it wakes up.
 */
export function useIdle(minutes: number, onIdle: () => void) {
  const idle = useEffectEvent(onIdle);
  useEffect(() => {
    let lastUsed = Date.now();
    const check = () => {
      if (Date.now() - lastUsed >= minutes * 60_000) idle();
    };
    const used = () => {
      // Waking the tablet is itself a touch, so look before noting it.
      check();
      lastUsed = Date.now();
    };
    const timer = setInterval(check, CHECK_EVERY_MS);
    const events = ['pointerdown', 'keydown', 'wheel'] as const;
    for (const name of events) window.addEventListener(name, used, { passive: true });
    return () => {
      clearInterval(timer);
      for (const name of events) window.removeEventListener(name, used);
    };
  }, [minutes]);
}
