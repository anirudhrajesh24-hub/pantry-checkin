import { useEffect, useState } from 'react';
import { askToKeepData, isDataKept } from '../../data/index.ts';
import { Button } from '../../parts/Button.tsx';
import { useWords } from '../../words/index.ts';
import { Part } from './Part.tsx';

/** Whether the browser promised not to clear the data when the device runs low on space. */
export function KeepData() {
  const words = useWords().settings;
  const [kept, setKept] = useState<boolean | null>(null);
  useEffect(() => {
    void isDataKept().then(setKept);
  }, []);
  if (kept === null) return null;
  return (
    <Part title={words.keepTitle} now={kept ? words.keepYes : words.keepNo}>
      <p>{kept ? words.keepYesExplained : words.keepNoExplained}</p>
      {!kept && (
        <Button onClick={() => void askToKeepData().then(setKept)}>
          {words.keepAsk}
        </Button>
      )}
    </Part>
  );
}
