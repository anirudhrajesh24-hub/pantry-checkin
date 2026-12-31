import { useState } from 'react';
import { usePantry } from '../../pantryContext.ts';
import { Button } from '../../parts/Button.tsx';
import { GoodNews } from '../../parts/GoodNews.tsx';
import { saveFile } from '../../saveFile.ts';
import { useWords } from '../../words/index.ts';
import { copyFileName } from './copyFileName.ts';
import { Notice } from '../../parts/Notice.tsx';
import { TextBox } from '../../parts/TextBox.tsx';
import { Tick } from '../../parts/Tick.tsx';

const SHORTEST_PASSWORD = 8;

export function SaveCopy() {
  const words = useWords().copies;
  const pantry = usePantry();
  const [savedAs, setSavedAs] = useState<string | null>(null);

  const [locking, setLocking] = useState(false);
  const [password, setPassword] = useState('');
  const [tooShort, setTooShort] = useState(false);

  const save = async () => {
    const short = locking && password.length < SHORTEST_PASSWORD;
    setTooShort(short);
    if (short) return;
    const now = new Date();
    const name = copyFileName(pantry.which, now);
    saveFile(name, await pantry.makeCopy(now, locking ? password : ''));
    setSavedAs(name);
  };
  return (
    <>
      <Tick label={words.usePassword} ticked={locking} onChange={setLocking} />
      {locking ? (
        // Shown as it is typed. A typing mistake nobody saw would lock them out for good.
        <TextBox
          label={words.password}
          hint={words.passwordHint}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
      ) : (
        <p>{words.noPassword}</p>
      )}
      {tooShort && <Notice>{words.passwordShort}</Notice>}
      <div className="actions">
        <Button look="main" onClick={() => void save()}>
          {words.save}
        </Button>
      </div>
      {savedAs && (
        <GoodNews>
          <p>{words.saved(savedAs)}</p>
          <p>{words.keepSafe}</p>
        </GoodNews>
      )}
    </>
  );
}
