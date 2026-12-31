import { useCallback, useState } from 'react';
import { useLive } from '../../data/useLive.ts';
import { usePantry } from '../../pantryContext.ts';
import { Button } from '../../parts/Button.tsx';
import { CoordinatorFrame } from '../../parts/CoordinatorFrame.tsx';
import { Icon } from '../../parts/Icon.tsx';
import type { Counted } from '../../rules/stock.ts';
import { useWords } from '../../words/index.ts';
import { ItemForm } from './ItemForm.tsx';
import { ItemPage } from './ItemPage.tsx';
import { LowNotice } from './LowNotice.tsx';
import './Stock.css';

function StockList({
  items,
  onPick,
}: {
  items: Counted[];
  onPick: (id: string) => void;
}) {
  const words = useWords().stock;
  if (items.length === 0) return <p>{words.none}</p>;
  return (
    <ul className="stock-list">
      {items.map((item) => (
        <li key={item.id}>
          <button type="button" className="stock-row" onClick={() => onPick(item.id)}>
            <strong>{item.name}</strong>
            {item.low && (
              <span className="stock-low">
                <Icon name="warning" /> {words.low}
              </span>
            )}
            <span>{words.left(item.amount)}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}

/** What is on the shelf. Press an item to write down what came in or went out. */
export function Stock() {
  const words = useWords();
  const pantry = usePantry();
  const [open, setOpen] = useState<string | null>(null);
  const ask = useCallback(() => pantry.listStock(), [pantry]);
  const items = useLive(ask);
  if (!items) return <CoordinatorFrame>{null}</CoordinatorFrame>;

  const item = items.find(({ id }) => id === open);
  const taken = items.filter(({ id }) => id !== open).map(({ name }) => name);
  const back = () => setOpen(null);

  const inside = () => {
    if (item) return <ItemPage item={item} taken={taken} onBack={back} />;
    if (open === 'new') {
      return (
        <div className="page">
          <h1>{words.stock.add}</h1>
          <ItemForm
            taken={taken}
            onSave={(details, amount) =>
              void pantry.addItem(details, amount, new Date()).then(back)
            }
          />
          <div className="actions">
            <Button icon="back" onClick={back}>
              {words.stock.back}
            </Button>
          </div>
        </div>
      );
    }
    return (
      <div className="page">
        <h1>{words.tools.stock.name}</h1>
        <LowNotice />
        <div className="actions">
          <Button look="main" icon="add" onClick={() => setOpen('new')}>
            {words.stock.add}
          </Button>
        </div>
        <StockList items={items} onPick={setOpen} />
      </div>
    );
  };
  return <CoordinatorFrame>{inside()}</CoordinatorFrame>;
}
