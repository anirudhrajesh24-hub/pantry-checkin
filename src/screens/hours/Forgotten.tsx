import { useCallback, useState } from 'react';
import { useLive } from '../../data/useLive.ts';
import { usePantry } from '../../pantryContext.ts';
import { Button } from '../../parts/Button.tsx';
import { Notice } from '../../parts/Notice.tsx';
import { TextBox } from '../../parts/TextBox.tsx';
import { endAt, type Shift } from '../../rules/hours.ts';
import { useToday } from '../../useToday.ts';
import { formatDay, formatTime } from '../../words/format.ts';
import { useWords } from '../../words/index.ts';

function OneShift({ shift }: { shift: Shift }) {
  const words = useWords();
  const pantry = usePantry();
  const [clock, setClock] = useState('');
  const [wrong, setWrong] = useState(false);

  const save = async () => {
    const end = endAt(shift, clock);
    setWrong(!end);
    if (end) await pantry.signOut(shift.id, end);
  };

  return (
    <div className="step">
      {wrong && <Notice>{words.hours.wrongTime}</Notice>}
      <TextBox
        type="time"
        label={words.hours.leftAt(shift.name, formatDay(words, shift.date))}
        hint={words.hours.cameAt(formatTime(words, shift.start))}
        value={clock}
        onChange={(event) => setClock(event.target.value)}
      />
      <div className="actions">
        <Button onClick={() => void save()}>{words.hours.saveTime}</Button>
      </div>
    </div>
  );
}

/** Nobody can guess when someone went home, so a person has to say. */
export function Forgotten() {
  const words = useWords().hours;
  const pantry = usePantry();
  const today = useToday();
  const ask = useCallback(() => pantry.listForgotten(today), [pantry, today]);
  const shifts = useLive(ask);
  if (!shifts?.length) return null;
  return (
    <section className="step">
      <h2>{words.forgotten}</h2>
      <p>{words.forgottenExplained}</p>
      {shifts.map((shift) => (
        <OneShift key={shift.id} shift={shift} />
      ))}
      <hr />
    </section>
  );
}
