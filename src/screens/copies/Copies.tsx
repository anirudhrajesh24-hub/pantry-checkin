import { useCallback } from 'react';
import { useLive } from '../../data/useLive.ts';
import { usePantry } from '../../pantryContext.ts';
import { Frame } from '../../parts/Frame.tsx';
import { Tabs } from '../../parts/Tabs.tsx';
import { toLocalDate } from '../../rules/dates.ts';
import { formatDay } from '../../words/format.ts';
import { useWords } from '../../words/index.ts';
import { SaveCopy } from './SaveCopy.tsx';
import { BringBack } from './BringBack.tsx';

export function Copies() {
  const words = useWords();
  const pantry = usePantry();
  const askLast = useCallback(() => pantry.getLastCopy(), [pantry]);
  const last = useLive(askLast);
  return (
    <Frame corner={<Tabs />}>
      <div className="page">
        <h1>{words.copies.title}</h1>
        <p>{words.copies.why}</p>
        {last !== undefined && (
          <p>
            {last
              ? words.copies.last(formatDay(words, toLocalDate(last)))
              : words.copies.never}
          </p>
        )}
        <SaveCopy />
        <hr />
        <BringBack />
      </div>
    </Frame>
  );
}
