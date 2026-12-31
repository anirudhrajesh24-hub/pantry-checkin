import { useEffect, useState } from 'react';
import { toLocalDate } from './rules/dates.ts';

/** Today's date, kept right on a tablet that is left on overnight. */
export function useToday(): string {
  const [today, setToday] = useState(() => toLocalDate(new Date()));
  useEffect(() => {
    const check = () => setToday(toLocalDate(new Date()));
    const timer = setInterval(check, 30_000);
    document.addEventListener('visibilitychange', check);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', check);
    };
  }, []);
  return today;
}
