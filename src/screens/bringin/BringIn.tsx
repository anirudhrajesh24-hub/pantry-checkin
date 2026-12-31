import { useState } from 'react';
import { Frame } from '../../parts/Frame.tsx';
import { Tabs } from '../../parts/Tabs.tsx';
import { type Columns, guessColumns } from '../../rules/importColumns.ts';
import type { Rows } from '../../rules/importFile.ts';
import { ChooseFile } from './ChooseFile.tsx';
import { MatchColumns } from './MatchColumns.tsx';
import { usePantry } from '../../pantryContext.ts';
import type { LastImport } from '../../data/index.ts';
import { type CheckedRow, checkRows } from '../../rules/importRows.ts';
import { Preview } from './Preview.tsx';
import { BroughtIn } from './BroughtIn.tsx';

interface OpenFile {
  name: string;
  rows: Rows;
}

/** Choose a file, match its columns, look it over, save. Nothing is saved before that. */
export function BringIn() {
  const pantry = usePantry();
  const [file, setFile] = useState<OpenFile | null>(null);
  const [columns, setColumns] = useState<Columns>({});
  const [saved, setSaved] = useState<LastImport | null>(null);
  const [checked, setChecked] = useState<CheckedRow[] | null>(null);

  const check = async ({ rows }: OpenFile) =>
    setChecked(checkRows(rows, columns, await pantry.listFamilies()));

  const save = async ({ name }: OpenFile, ready: CheckedRow[]) => {
    setSaved(await pantry.saveImport(ready, name, new Date()));
    setFile(null);
    setChecked(null);
  };

  return (
    <Frame corner={<Tabs />}>
      <div className="page">
        {saved && <BroughtIn last={saved} />}
        {!file && !saved && (
          <ChooseFile
            onRead={(name, rows) => {
              setFile({ name, rows });
              setColumns(guessColumns(rows[0] ?? []));
            }}
          />
        )}
        {file && !checked && (
          <MatchColumns
            rows={file.rows}
            columns={columns}
            onChange={setColumns}
            onNext={() => void check(file)}
            onBack={() => setFile(null)}
          />
        )}
        {file && checked && (
          <Preview
            rows={checked}
            onSave={(ready) => void save(file, ready)}
            onBack={() => setChecked(null)}
          />
        )}
      </div>
    </Frame>
  );
}
