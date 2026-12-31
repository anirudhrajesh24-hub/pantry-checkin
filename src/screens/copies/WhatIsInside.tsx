import type { OpenedCopy } from '../../data/index.ts';
import { Button } from '../../parts/Button.tsx';
import { toLocalDate } from '../../rules/dates.ts';
import { formatDay } from '../../words/format.ts';
import { useWords } from '../../words/index.ts';
import { useCallback, useState } from 'react';
import { useLive } from '../../data/useLive.ts';
import { usePantry } from '../../pantryContext.ts';
import { GoodNews } from '../../parts/GoodNews.tsx';
import { Notice } from '../../parts/Notice.tsx';
import { saveFile } from '../../saveFile.ts';
import { copyFileName } from './copyFileName.ts';

interface Props {
  copy: OpenedCopy;
  onStop: () => void;
}

export function WhatIsInside({ copy, onStop }: Props) {
  const words = useWords();
  const { settings, families, visits } = copy.contents;
  const savedOn = formatDay(words, toLocalDate(copy.savedAt));
  const pantry = usePantry();
  const askHere = useCallback(() => pantry.listFamilies(), [pantry]);
  const here = useLive(askHere);
  const [result, setResult] = useState<'working' | 'done' | 'failed' | null>(null);

  const replace = async () => {
    if (!here) return;
    setResult('working');
    try {
      if (here.length > 0) {
        const now = new Date();
        const before = copyFileName(pantry.which, now, 'before');
        saveFile(before, await pantry.makeCopy(now));
      }
      await pantry.bringBack(copy.contents);
      setResult('done');
    } catch {
      setResult('failed');
    }
  };

  if (!here) return null;
  if (result === 'done') {
    return (
      <GoodNews>
        <p>{words.copies.replaced}</p>
        <p>{words.families(families.length)}</p>
      </GoodNews>
    );
  }
  return (
    <section className="step">
      <h2>{words.copies.insideTitle}</h2>
      <ul>
        <li>{settings.pantryName}</li>
        <li>{words.copies.savedOn(savedOn, copy.savedAt.getFullYear())}</li>
        <li>{words.families(families.length)}</li>
        <li>{words.copies.visits(visits.length)}</li>
      </ul>
      {here.length > 0 ? (
        <Notice>{words.copies.replaceExplained(words.families(here.length))}</Notice>
      ) : (
        <p>{words.copies.nothingHere}</p>
      )}
      {result === 'failed' && <Notice>{words.copies.replaceFailed}</Notice>}
      <div className="actions">
        <Button look="main" icon="back" onClick={onStop}>
          {words.copies.stop}
        </Button>
        <Button
          look="remove"
          disabled={result === 'working'}
          onClick={() => void replace()}
        >
          {words.copies.replace}
        </Button>
      </div>
    </section>
  );
}
