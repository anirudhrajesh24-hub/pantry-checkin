import { useState } from 'react';
import { type CopyProblem, CopyTrouble, type OpenedCopy } from '../../data/index.ts';
import { usePantry } from '../../pantryContext.ts';
import { Button } from '../../parts/Button.tsx';
import { FileButton } from '../../parts/FileButton.tsx';
import { Notice } from '../../parts/Notice.tsx';
import { TextBox } from '../../parts/TextBox.tsx';
import { useWords } from '../../words/index.ts';
import { WhatIsInside } from './WhatIsInside.tsx';

type Problem = CopyProblem | 'otherPantry';

/** Opens a copy and shows what is in it. Nothing changes until the last step. */
export function BringBack() {
  const words = useWords().copies;
  const pantry = usePantry();
  const [file, setFile] = useState<File | null>(null);
  const [password, setPassword] = useState('');
  const [problem, setProblem] = useState<Problem | null>(null);
  const [copy, setCopy] = useState<OpenedCopy | null>(null);

  const open = async (chosen: File, typed: string) => {
    setProblem(null);
    setCopy(null);
    setFile(chosen);
    try {
      const opened = await pantry.openCopy(chosen, typed);
      // Practice families must never end up in a real pantry, or the other way around.
      if (opened.which === pantry.which) setCopy(opened);
      else setProblem('otherPantry');
    } catch (error) {
      setProblem(error instanceof CopyTrouble ? error.problem : 'damaged');
    }
  };

  if (copy) return <WhatIsInside copy={copy} onStop={() => setCopy(null)} />;

  const locked = problem === 'needsPassword' || problem === 'wrongPassword';
  return (
    <section className="step">
      <h2>{words.bringBackTitle}</h2>
      {problem && problem !== 'needsPassword' && (
        <Notice>{words.problems[problem]}</Notice>
      )}
      {locked && file ? (
        <form
          className="step"
          onSubmit={(event) => {
            event.preventDefault();
            void open(file, password);
          }}
        >
          <TextBox
            label={words.typePassword(file.name)}
            autoFocus
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          <div className="actions">
            <Button type="submit" look="main">
              {words.openCopy}
            </Button>
            <Button icon="back" onClick={() => setProblem(null)}>
              {words.stop}
            </Button>
          </div>
        </form>
      ) : (
        <>
          <p>{words.bringBackExplained}</p>
          <div className="actions">
            <FileButton
              look="plain"
              accept=".json"
              onFile={(chosen) => {
                setPassword('');
                void open(chosen, '');
              }}
            >
              {words.chooseCopy}
            </FileButton>
          </div>
        </>
      )}
    </section>
  );
}
