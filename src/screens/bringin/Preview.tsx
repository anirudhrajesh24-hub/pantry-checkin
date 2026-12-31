import { useState } from 'react';
import { Button } from '../../parts/Button.tsx';
import { Notice } from '../../parts/Notice.tsx';
import type { CheckedRow } from '../../rules/importRows.ts';
import { countPeople } from '../../rules/types.ts';
import { useWords } from '../../words/index.ts';
import './Preview.css';

const ROWS_AT_A_TIME = 20;

interface Props {
  rows: CheckedRow[];
  onSave: (ready: CheckedRow[]) => void;
  onBack: () => void;
}

export function Preview({ rows, onSave, onBack }: Props) {
  const allWords = useWords();
  const words = allWords.bringIn;
  const [shown, setShown] = useState(ROWS_AT_A_TIME);
  const [saving, setSaving] = useState(false);

  const ready = rows.filter(({ problems }) => problems.length === 0);
  const stuck = rows.filter(({ problems }) => problems.length > 0);
  // Rows with something to say come first, so nobody has to hunt for them.
  const worthALook = ready.filter(({ notes }) => notes.length > 0);
  const plain = ready.filter(({ notes }) => notes.length === 0);
  const inOrder = [...stuck, ...worthALook, ...plain];

  const explain = ({ problems, notes }: CheckedRow) =>
    [
      ...problems.map((problem) => words.problems[problem]),
      ...notes.map((note) => words.notes[note]),
    ].join(' ');

  return (
    <>
      <h1>{words.ready(ready.length)}</h1>
      {stuck.length > 0 && <Notice>{words.stuck(stuck.length)}</Notice>}
      <div className="actions">
        <Button
          look="main"
          disabled={ready.length === 0 || saving}
          onClick={() => {
            setSaving(true);
            onSave(ready);
          }}
        >
          {words.save(ready.length)}
        </Button>
        <Button icon="back" onClick={onBack}>
          {words.backToColumns}
        </Button>
      </div>
      <table className="preview">
        <thead>
          <tr>
            <th>{words.rowTitle}</th>
            <th>{words.columns.id}</th>
            <th>{words.nameTitle}</th>
            <th>{words.peopleTitle}</th>
            <th>{words.noteTitle}</th>
          </tr>
        </thead>
        <tbody>
          {inOrder.slice(0, shown).map((row) => (
            <tr key={row.line} className={row.problems.length > 0 ? 'stuck' : undefined}>
              <td>{row.line}</td>
              <td>{row.id}</td>
              <td>{row.details.name}</td>
              <td>{countPeople(row.details.household)}</td>
              <td>
                {row.problems.length > 0 && <strong>{words.leftOut} </strong>}
                {explain(row)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {inOrder.length > shown && (
        <Button onClick={() => setShown(shown + ROWS_AT_A_TIME)}>
          {allWords.familyList.more}
        </Button>
      )}
    </>
  );
}
