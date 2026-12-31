import { type ReactNode, useState } from 'react';
import { isLocalDate } from '../rules/dates.ts';
import { type Range, RANGE_NAMES, type RangeName, rangeFor } from '../rules/range.ts';
import { useToday } from '../useToday.ts';
import { useWords } from '../words/index.ts';
import { Notice } from './Notice.tsx';
import { TextBox } from './TextBox.tsx';
import './PickDates.css';

/** Buttons for the usual dates. What is inside is shown for the dates picked. */
export function PickDates({ children }: { children: (range: Range) => ReactNode }) {
  const words = useWords().reports;
  const today = useToday();
  const [choice, setChoice] = useState<RangeName | 'choose'>('month');
  const [chosen, setChosen] = useState(() => rangeFor('month', today));
  const range = choice === 'choose' ? chosen : rangeFor(choice, today);
  const rangeIsRight =
    isLocalDate(range.from) && isLocalDate(range.to) && range.from <= range.to;

  return (
    <>
      <div className="actions" role="group" aria-label={words.dates}>
        {[...RANGE_NAMES, 'choose' as const].map((name) => (
          <button
            key={name}
            type="button"
            className="range"
            aria-pressed={choice === name}
            onClick={() => setChoice(name)}
          >
            {words[name]}
          </button>
        ))}
      </div>
      {choice === 'choose' && (
        <div className="range-dates">
          <TextBox
            label={words.from}
            type="date"
            value={chosen.from}
            onChange={(event) => setChosen({ ...chosen, from: event.target.value })}
          />
          <TextBox
            label={words.to}
            type="date"
            value={chosen.to}
            onChange={(event) => setChosen({ ...chosen, to: event.target.value })}
          />
        </div>
      )}
      {rangeIsRight ? children(range) : <Notice>{words.wrongDates}</Notice>}
    </>
  );
}
