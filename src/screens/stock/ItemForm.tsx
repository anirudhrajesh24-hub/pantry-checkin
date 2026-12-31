import { type SubmitEvent, useState } from 'react';
import { Button } from '../../parts/Button.tsx';
import { Notice } from '../../parts/Notice.tsx';
import { TextBox } from '../../parts/TextBox.tsx';
import { readAmount, type StockItem } from '../../rules/stock.ts';
import { useWords } from '../../words/index.ts';

interface Props {
  /** Left out for a new item, which also asks how many there are now. */
  item?: StockItem;
  /** Names already in the list. */
  taken: string[];
  onSave: (details: Omit<StockItem, 'id'>, amount: number) => void;
}

const same = (a: string, b: string) => a.toLowerCase() === b.toLowerCase();

export function ItemForm({ item, taken, onSave }: Props) {
  const words = useWords().stock;
  const [name, setName] = useState(item?.name ?? '');
  const [amount, setAmount] = useState('');
  const [lowBelow, setLowBelow] = useState(item?.lowBelow ? String(item.lowBelow) : '');
  const [problem, setProblem] = useState<string | null>(null);

  const save = (event: SubmitEvent) => {
    event.preventDefault();
    const typed = name.trim();
    if (!typed) return setProblem(words.nameMissing);
    if (taken.some((each) => same(each, typed))) return setProblem(words.nameTaken);
    // Nothing typed, or a plain 0, is a fine answer here.
    const read = (text: string) => (/^0*$/.test(text.trim()) ? 0 : readAmount(text));
    const [startWith, low] = [read(amount), read(lowBelow)];
    if (startWith === null || low === null) return setProblem(words.needAmount);
    onSave({ name: typed, lowBelow: low }, startWith);
  };

  return (
    <form className="step" onSubmit={save}>
      {problem && <Notice>{problem}</Notice>}
      <TextBox
        label={words.itemName}
        value={name}
        onChange={(event) => setName(event.target.value)}
      />
      {!item && (
        <TextBox
          label={words.startWith}
          inputMode="numeric"
          value={amount}
          onChange={(event) => setAmount(event.target.value)}
        />
      )}
      <TextBox
        label={words.lowBelow}
        hint={words.lowHint}
        inputMode="numeric"
        value={lowBelow}
        onChange={(event) => setLowBelow(event.target.value)}
      />
      <div className="actions">
        <Button type="submit" look="main">
          {item ? words.saveChanges : words.save}
        </Button>
      </div>
    </form>
  );
}
