import { useState } from 'react';
import { usePantry } from '../../pantryContext.ts';
import { Button } from '../../parts/Button.tsx';
import type { Counted } from '../../rules/stock.ts';
import { useWords } from '../../words/index.ts';
import { ItemForm } from './ItemForm.tsx';
import { MoveStock } from './MoveStock.tsx';

interface Props {
  item: Counted;
  taken: string[];
  onBack: () => void;
}

export function ItemPage({ item, taken, onBack }: Props) {
  const words = useWords().stock;
  const pantry = usePantry();
  const [doing, setDoing] = useState<'counting' | 'changing' | 'removing'>('counting');
  const stop = () => setDoing('counting');

  if (doing === 'removing') {
    return (
      <div className="page">
        <h1>{words.removeQuestion(item.name)}</h1>
        <p>{words.removeExplained}</p>
        <div className="actions">
          <Button look="main" onClick={stop}>
            {words.keep}
          </Button>
          <Button
            look="remove"
            onClick={() => void pantry.removeItem(item.id).then(onBack)}
          >
            {words.yesRemove}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <h1>{item.name}</h1>
      <p className="stock-left">{words.left(item.amount)}</p>
      {doing === 'changing' ? (
        <ItemForm
          item={item}
          taken={taken}
          onSave={(details) => void pantry.changeItem(item.id, details).then(stop)}
        />
      ) : (
        <>
          <MoveStock item={item} />
          <hr />
        </>
      )}
      <div className="actions">
        <Button icon="back" onClick={doing === 'changing' ? stop : onBack}>
          {words.back}
        </Button>
        {doing === 'counting' && (
          <>
            <Button onClick={() => setDoing('changing')}>{words.change}</Button>
            <Button look="remove" onClick={() => setDoing('removing')}>
              {words.remove}
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
