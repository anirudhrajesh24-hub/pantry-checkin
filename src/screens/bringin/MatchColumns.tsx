import { Button } from '../../parts/Button.tsx';
import { Choice } from '../../parts/Choice.tsx';
import { COLUMN_KINDS, type Columns } from '../../rules/importColumns.ts';
import type { Rows } from '../../rules/importFile.ts';
import { useWords } from '../../words/index.ts';
import { Notice } from '../../parts/Notice.tsx';
import './MatchColumns.css';

interface Props {
  rows: Rows;
  columns: Columns;
  onChange: (columns: Columns) => void;
  onNext: () => void;
  onBack: () => void;
}

export function MatchColumns({ rows, columns, onChange, onNext, onBack }: Props) {
  const { bringIn: words, setup } = useWords();
  const [titles = [], ...families] = rows;
  /** The first thing in a column, so people can see that they matched the right one. */
  const example = (column: number) =>
    families.map((row) => row[column]).find((cell) => cell) ?? '';

  return (
    <>
      <h1>{words.matchTitle}</h1>
      <p>{words.matchExplained}</p>
      <div className="match">
        {COLUMN_KINDS.map((kind) => {
          const column = columns[kind];
          return (
            <div key={kind} className="match-one">
              <Choice
                label={words.columns[kind]}
                value={column ?? ''}
                onChange={(event) => {
                  const picked = event.target.value;
                  onChange({ ...columns, [kind]: picked === '' ? undefined : +picked });
                }}
              >
                <option value="">{words.noColumn}</option>
                {titles.map((title, at) => (
                  // Titles can repeat, but a column's place in the file never does.
                  <option key={at} value={at}>
                    {title || words.untitled(at + 1)}
                  </option>
                ))}
              </Choice>
              <p>{column !== undefined && words.example(example(column))}</p>
            </div>
          );
        })}
      </div>
      {columns.name === undefined && <Notice>{words.needName}</Notice>}
      <div className="actions">
        <Button look="main" disabled={columns.name === undefined} onClick={onNext}>
          {setup.next}
        </Button>
        <Button icon="back" onClick={onBack}>
          {words.otherFile}
        </Button>
      </div>
    </>
  );
}
