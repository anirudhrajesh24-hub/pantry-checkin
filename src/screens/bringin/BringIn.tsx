import { useState } from 'react';
import { Frame } from '../../parts/Frame.tsx';
import { Tabs } from '../../parts/Tabs.tsx';
import type { Rows } from '../../rules/importFile.ts';
import { ChooseFile } from './ChooseFile.tsx';

interface OpenFile {
  name: string;
  rows: Rows;
}

/** Choose a file, match its columns, look it over, save. Nothing is saved before that. */
export function BringIn() {
  const [file, setFile] = useState<OpenFile | null>(null);

  return (
    <Frame corner={<Tabs />}>
      <div className="page">
        {!file && (
          <ChooseFile
            onRead={(name, rows) => {
              setFile({ name, rows });
            }}
          />
        )}
      </div>
    </Frame>
  );
}
