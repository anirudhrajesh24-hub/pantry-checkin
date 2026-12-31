import { useCallback } from 'react';
import { useLive } from '../../data/useLive.ts';
import { usePantry } from '../../pantryContext.ts';
import { Button } from '../../parts/Button.tsx';
import { useToday } from '../../useToday.ts';
import { useWords } from '../../words/index.ts';

/** How many people are waiting. Someone adds them, and each check-in takes one off. */
export function Line() {
  const words = useWords().day;
  const pantry = usePantry();
  const today = useToday();
  const ask = useCallback(() => pantry.countLine(today), [pantry, today]);
  const people = useLive(ask);
  if (people === undefined) return null;
  return (
    <section className="line" aria-labelledby="line-title">
      <h2 id="line-title">{words.inLine}</h2>
      <p className="line-people" role="status">
        {people}
      </p>
      <Button look="main" huge icon="add" onClick={() => void pantry.moveLine(today, 1)}>
        {words.joined}
      </Button>
      <Button disabled={people === 0} onClick={() => void pantry.moveLine(today, -1)}>
        {words.left}
      </Button>
      <p>{words.lineExplained}</p>
    </section>
  );
}
