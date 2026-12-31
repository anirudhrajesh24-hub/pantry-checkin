import { useState } from 'react';
import { Frame } from '../../parts/Frame.tsx';
import { Tabs } from '../../parts/Tabs.tsx';
import { RANGE_NAMES, type RangeName, rangeFor } from '../../rules/range.ts';
import { useToday } from '../../useToday.ts';
import { formatRange } from '../../words/format.ts';
import { useWords } from '../../words/index.ts';
import './Reports.css';

export function Reports() {
  const words = useWords();
  const today = useToday();
  const [choice, setChoice] = useState<RangeName>('month');
  const range = rangeFor(choice, today);

  return (
    <Frame corner={<Tabs />}>
      <div className="page">
        <h1>{words.reports.title}</h1>
        <div className="actions" role="group" aria-label={words.reports.dates}>
          {RANGE_NAMES.map((name) => (
            <button
              key={name}
              type="button"
              className="range"
              aria-pressed={choice === name}
              onClick={() => setChoice(name)}
            >
              {words.reports[name]}
            </button>
          ))}
        </div>
        <h2>{formatRange(words, range)}</h2>
      </div>
    </Frame>
  );
}
