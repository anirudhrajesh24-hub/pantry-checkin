import { useState } from 'react';
import { Frame } from '../../parts/Frame.tsx';
import { Tabs } from '../../parts/Tabs.tsx';
import { RANGE_NAMES, type RangeName, rangeFor } from '../../rules/range.ts';
import { useToday } from '../../useToday.ts';
import { formatRange } from '../../words/format.ts';
import { useWords } from '../../words/index.ts';
import { Notice } from '../../parts/Notice.tsx';
import { TextBox } from '../../parts/TextBox.tsx';
import { isLocalDate } from '../../rules/dates.ts';
import './Reports.css';

export function Reports() {
  const words = useWords();
  const today = useToday();
  const [choice, setChoice] = useState<RangeName | 'choose'>('month');
  const [chosen, setChosen] = useState(() => rangeFor('month', today));
  const range = choice === 'choose' ? chosen : rangeFor(choice, today);
  const rangeIsRight =
    isLocalDate(range.from) && isLocalDate(range.to) && range.from <= range.to;

  return (
    <Frame corner={<Tabs />}>
      <div className="page">
        <h1>{words.reports.title}</h1>
        <div className="actions" role="group" aria-label={words.reports.dates}>
          {[...RANGE_NAMES, 'choose' as const].map((name) => (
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
        {choice === 'choose' && (
          <div className="range-dates">
            <TextBox
              label={words.reports.from}
              type="date"
              value={chosen.from}
              onChange={(event) => setChosen({ ...chosen, from: event.target.value })}
            />
            <TextBox
              label={words.reports.to}
              type="date"
              value={chosen.to}
              onChange={(event) => setChosen({ ...chosen, to: event.target.value })}
            />
          </div>
        )}
        {rangeIsRight ? (
          <h2>{formatRange(words, range)}</h2>
        ) : (
          <Notice>{words.reports.wrongDates}</Notice>
        )}
      </div>
    </Frame>
  );
}
