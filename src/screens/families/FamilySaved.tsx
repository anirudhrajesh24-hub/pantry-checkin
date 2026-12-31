import { Button } from '../../parts/Button.tsx';
import type { Family } from '../../rules/types.ts';
import { useWords } from '../../words/index.ts';
import './FamilySaved.css';

interface Props {
  family: Family;
  onAddAnother: () => void;
}

export function FamilySaved({ family, onAddAnother }: Props) {
  const words = useWords().familySaved;
  return (
    <div className="saved" role="status">
      <h1>{words.title(family.name)}</h1>
      <p>{words.theirNumber}</p>
      <p className="saved-number">{family.id}</p>
      <div className="actions">
        <Button onClick={onAddAnother}>{words.addAnother}</Button>
      </div>
    </div>
  );
}
