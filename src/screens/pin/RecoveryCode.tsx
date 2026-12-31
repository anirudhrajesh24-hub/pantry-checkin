import { useState } from 'react';
import { useSettings } from '../../pantryContext.ts';
import { Button } from '../../parts/Button.tsx';
import { PrintNow } from '../../parts/PrintNow.tsx';
import { useWords } from '../../words/index.ts';
import './RecoveryCode.css';

interface Props {
  code: string;
  /** During setup the settings are not saved yet, so the name is passed in. */
  pantryName?: string;
  onDone: () => void;
}

/** Shows the code this one time. We only keep a scrambled copy, so we can't show it later. */
export function RecoveryCode({ code, pantryName, onDone }: Props) {
  const words = useWords().recovery;
  const saved = useSettings();
  const [printing, setPrinting] = useState(false);
  const slip = (
    <>
      <p>{words.explained}</p>
      <p className="recovery-code">{code}</p>
    </>
  );
  return (
    <div className="page">
      <h1>{words.title}</h1>
      {slip}
      <p>{words.once}</p>
      <div className="actions">
        <Button look="main" onClick={onDone}>
          {words.done}
        </Button>
        <Button icon="print" onClick={() => setPrinting(true)}>
          {words.print}
        </Button>
      </div>
      {printing && (
        <PrintNow onDone={() => setPrinting(false)}>
          <article className="recovery-paper">
            <h1>{pantryName ?? saved.pantryName}</h1>
            {slip}
          </article>
        </PrintNow>
      )}
    </div>
  );
}
