import type { OpenedCopy } from '../../data/index.ts';
import { Button } from '../../parts/Button.tsx';
import { toLocalDate } from '../../rules/dates.ts';
import { formatDay } from '../../words/format.ts';
import { useWords } from '../../words/index.ts';

interface Props {
  copy: OpenedCopy;
  onStop: () => void;
}

export function WhatIsInside({ copy, onStop }: Props) {
  const words = useWords();
  const { settings, families, visits } = copy.contents;
  const savedOn = formatDay(words, toLocalDate(copy.savedAt));
  return (
    <section className="step">
      <h2>{words.copies.insideTitle}</h2>
      <ul>
        <li>{settings.pantryName}</li>
        <li>{words.copies.savedOn(savedOn, copy.savedAt.getFullYear())}</li>
        <li>{words.families(families.length)}</li>
        <li>{words.copies.visits(visits.length)}</li>
      </ul>
      <div className="actions">
        <Button icon="back" onClick={onStop}>
          {words.copies.stop}
        </Button>
      </div>
    </section>
  );
}
