import { useCallback } from 'react';
import { useLive } from '../../data/useLive.ts';
import { usePantry } from '../../pantryContext.ts';
import { Notice } from '../../parts/Notice.tsx';
import { useWords } from '../../words/index.ts';

export function LowNotice() {
  const words = useWords().stock;
  const pantry = usePantry();
  const ask = useCallback(() => pantry.listStock(), [pantry]);
  const low = useLive(ask)?.filter((item) => item.low) ?? [];
  if (low.length === 0) return null;
  return <Notice>{words.runningLow(low.map(({ name }) => name).join(', '))}</Notice>;
}
