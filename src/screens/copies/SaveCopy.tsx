import { useState } from 'react';
import { usePantry } from '../../pantryContext.ts';
import { Button } from '../../parts/Button.tsx';
import { GoodNews } from '../../parts/GoodNews.tsx';
import { saveFile } from '../../saveFile.ts';
import { useWords } from '../../words/index.ts';
import { copyFileName } from './copyFileName.ts';

export function SaveCopy() {
  const words = useWords().copies;
  const pantry = usePantry();
  const [savedAs, setSavedAs] = useState<string | null>(null);

  const save = async () => {
    const now = new Date();
    const name = copyFileName(pantry.which, now);
    saveFile(name, await pantry.makeCopy(now));
    setSavedAs(name);
  };
  return (
    <>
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
