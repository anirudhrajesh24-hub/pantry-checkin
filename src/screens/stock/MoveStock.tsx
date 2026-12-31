import { useCallback, useState } from 'react';
import { useLive } from '../../data/useLive.ts';
import { usePantry } from '../../pantryContext.ts';
import { Button } from '../../parts/Button.tsx';
import { GoodNews } from '../../parts/GoodNews.tsx';
import { Notice } from '../../parts/Notice.tsx';
import { TextBox } from '../../parts/TextBox.tsx';
import { type Counted, readAmount } from '../../rules/stock.ts';
import { formatDay } from '../../words/format.ts';
import { useWords } from '../../words/index.ts';

const HOW_MANY_CHANGES = 10;

/** Writes down some of an item coming in or going out, and lists the latest. */
export function MoveStock({ item }: { item: Counted }) {
  const words = useWords();
  const pantry = usePantry();
  const [text, setText] = useState('');
  const [problem, setProblem] = useState<string | null>(null);
  const [done, setDone] = useState<{ id: string; change: number } | null>(null);
  const ask = useCallback(() => pantry.listMoves(item.id), [pantry, item.id]);
  const moves = useLive(ask);

  const describe = (change: number) =>
    change > 0 ? words.stock.movedIn(change) : words.stock.movedOut(-change);

  const move = async (direction: 1 | -1) => {
    const amount = readAmount(text);
    setDone(null);
    if (!amount) return setProblem(words.stock.needAmount);
    if (direction < 0 && amount > item.amount) {
      return setProblem(words.stock.tooMany(item.amount));
    }
    const change = direction * amount;
    const id = await pantry.moveStock(item.id, change, new Date());
    setProblem(null);
    setText('');
    setDone({ id, change });
  };

  const undo = async (id: string) => {
    await pantry.undoMove(id);
    setDone(null);
  };

  return (
    <>
      {problem && <Notice>{problem}</Notice>}
      {done && (
        <div className="actions">
          <GoodNews>{describe(done.change)}</GoodNews>
          <Button icon="undo" onClick={() => void undo(done.id)}>
            {words.checkIn.undo}
          </Button>
        </div>
      )}
      <TextBox
        label={words.stock.howMany}
        inputMode="numeric"
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      <div className="actions">
        <Button icon="add" onClick={() => void move(1)}>
          {words.stock.cameIn}
        </Button>
        <Button icon="out" onClick={() => void move(-1)}>
          {words.stock.wentOut}
        </Button>
      </div>
      {moves && moves.length > 0 && (
        <section>
          <h2>{words.stock.history}</h2>
          <table className="table">
            <tbody>
              {moves.slice(0, HOW_MANY_CHANGES).map(({ id, date, change }) => (
                <tr key={id}>
                  <th scope="row">{formatDay(words, date)}</th>
                  <td>{describe(change)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}
    </>
  );
}
