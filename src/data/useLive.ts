import { liveQuery } from 'dexie';
import { useEffect, useState } from 'react';

/**
 * Keeps an answer from the pantry up to date. When a visit is saved, every count that
 * depends on it changes by itself. Wrap `ask` in useCallback.
 */
export function useLive<T>(ask: () => Promise<T>): T | undefined {
  const [answer, setAnswer] = useState<{ ask: () => Promise<T>; value: T }>();
  useEffect(() => {
    const watching = liveQuery(ask).subscribe({
      next: (value) => setAnswer({ ask, value }),
      error: (error: unknown) => {
        // Passed on, so the page's own error screen can explain it.
        setAnswer(() => {
          throw error;
        });
      },
    });
    return () => watching.unsubscribe();
  }, [ask]);
  // An answer to an older question is no answer.
  return answer?.ask === ask ? answer.value : undefined;
}
