import { useState } from 'react';
import { usePantry } from '../../pantryContext.ts';
import { Button } from '../../parts/Button.tsx';
import type { Family } from '../../rules/types.ts';
import { useWords } from '../../words/index.ts';
import './NotComing.css';

/** Marks a family as not coming anymore, after saying exactly what that does. */
export function NotComing({ family }: { family: Family }) {
  const words = useWords().familyPage;
  const pantry = usePantry();
  const [asking, setAsking] = useState(false);

  if (!asking) {
    return (
      <div className="notcoming">
        <Button look="remove" onClick={() => setAsking(true)}>
          {words.markNotComing}
        </Button>
      </div>
    );
  }
  return (
    <div className="notcoming">
      <h2>{words.notComingQuestion(family.name)}</h2>
      <p>{words.notComingExplained(family.id)}</p>
      <div className="actions">
        <Button look="main" icon="back" autoFocus onClick={() => setAsking(false)}>
          {words.keepComing}
        </Button>
        <Button
          look="remove"
          onClick={() => {
            setAsking(false);
            void pantry.setNotComing(family.id, true);
          }}
        >
          {words.yesNotComing}
        </Button>
      </div>
    </div>
  );
}
