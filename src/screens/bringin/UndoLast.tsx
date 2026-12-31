import { useState } from 'react';
import type { LastImport, UndoneImport } from '../../data/index.ts';
import { usePantry } from '../../pantryContext.ts';
import { Button } from '../../parts/Button.tsx';
import { Notice } from '../../parts/Notice.tsx';
import { useWords } from '../../words/index.ts';

interface Props {
  last: LastImport;
  onUndone: (undone: UndoneImport) => void;
}

/** Takes a whole list back out, after saying exactly what that means. */
export function UndoLast({ last, onUndone }: Props) {
  const words = useWords().bringIn;
  const pantry = usePantry();
  const [asking, setAsking] = useState(false);
  const undo = async () => onUndone(await pantry.undoImport(last.id));

  if (!asking) {
    return (
      <div className="actions">
        <Button icon="undo" onClick={() => setAsking(true)}>
          {words.undo(last.fileName)}
        </Button>
      </div>
    );
  }
  return (
    <>
      <Notice>{words.undoExplained(last.families, last.fileName)}</Notice>
      <div className="actions">
        <Button look="main" icon="back" autoFocus onClick={() => setAsking(false)}>
          {words.undoNo}
        </Button>
        <Button look="remove" onClick={() => void undo()}>
          {words.undoYes}
        </Button>
      </div>
    </>
  );
}
