import { Button } from '../../parts/Button.tsx';
import type { Family } from '../../rules/types.ts';
import { useWords } from '../../words/index.ts';
import { go } from '../../route.ts';
import { useState } from 'react';
import { PrintCards } from '../../parts/PrintCards.tsx';
import './FamilySaved.css';

interface Props {
  family: Family;
  onAddAnother: () => void;
}

export function FamilySaved({ family, onAddAnother }: Props) {
  const { familySaved: words, cards: cardWords } = useWords();
  const [printing, setPrinting] = useState(false);
  return (
    <div className="saved" role="status">
      <h1>{words.title(family.name)}</h1>
      <p>{words.theirNumber}</p>
      <p className="saved-number">{family.id}</p>
      <div className="actions">
        <Button look="main" icon="check" onClick={() => go('checkin', family.id)}>
          {words.checkIn}
        </Button>
        <Button icon="print" onClick={() => setPrinting(true)}>
          {cardWords.printOne}
        </Button>
        <Button onClick={onAddAnother}>{words.addAnother}</Button>
      </div>
      {printing && <PrintCards families={[family]} onDone={() => setPrinting(false)} />}
    </div>
  );
}
