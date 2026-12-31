import { useEffect, useState } from 'react';
import { usePantry } from '../../pantryContext.ts';
import { Button } from '../../parts/Button.tsx';
import { go } from '../../route.ts';
import { toLocalDate } from '../../rules/dates.ts';
import { formatDay } from '../../words/format.ts';
import { useWords } from '../../words/index.ts';
import { Part } from './Part.tsx';

/** Says when the last copy was saved, so nobody has to go and look. */
export function SavedCopies() {
  const words = useWords();
  const pantry = usePantry();
  const [last, setLast] = useState<Date | null>(null);
  useEffect(() => {
    void pantry.getLastCopy().then(setLast);
  }, [pantry]);
  const now = last ? formatDay(words, toLocalDate(last)) : words.settings.copiesNever;
  return (
    <Part title={words.settings.copiesTitle} now={now}>
      <Button onClick={() => go('copies')}>{words.settings.copiesOpen}</Button>
    </Part>
  );
}
