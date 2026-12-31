import { useState } from 'react';
import { Frame } from '../../parts/Frame.tsx';
import { Tabs } from '../../parts/Tabs.tsx';
import { type Columns, guessColumns } from '../../rules/importColumns.ts';
import type { Rows } from '../../rules/importFile.ts';
import { ChooseFile } from './ChooseFile.tsx';
import { MatchColumns } from './MatchColumns.tsx';

interface OpenFile {
  name: string;
  rows: Rows;
}

/** Choose a file, match its columns, look it over, save. Nothing is saved before that. */
export function BringIn() {
  const [file, setFile] = useState<OpenFile | null>(null);
  const [columns, setColumns] = useState<Columns>({});

  return (
    <Frame corner={<Tabs />}>
      <div className="page">
        {!file && (
          <ChooseFile
            onRead={(name, rows) => {
              setFile({ name, rows });
              setColumns(guessColumns(rows[0] ?? []));
            }}
          />
        )}
        {file && (
          <MatchColumns
            rows={file.rows}
            columns={columns}
            onChange={setColumns}
            onBack={() => setFile(null)}
          />
        )}
      </div>
    </Frame>
  );
}
