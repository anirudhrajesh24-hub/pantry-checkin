import { useState } from 'react';
import { FileButton } from '../../parts/FileButton.tsx';
import { Notice } from '../../parts/Notice.tsx';
import {
  type FileProblem,
  FileTrouble,
  readList,
  type Rows,
} from '../../rules/importFile.ts';
import { useWords } from '../../words/index.ts';

export function ChooseFile({ onRead }: { onRead: (name: string, rows: Rows) => void }) {
  const words = useWords().bringIn;
  const [problem, setProblem] = useState<FileProblem | null>(null);

  const read = async (file: File) => {
    setProblem(null);
    try {
      onRead(file.name, await readList(file));
    } catch (error) {
      setProblem(error instanceof FileTrouble ? error.problem : 'unreadable');
    }
  };
  return (
    <>
      <h1>{words.title}</h1>
      <p>{words.explained}</p>
      <p>{words.firstRow}</p>
      {problem && <Notice>{words.fileProblems[problem]}</Notice>}
      <div className="actions">
        <FileButton accept=".csv,.txt,.xlsx,.xls" onFile={(file) => void read(file)}>
          {words.choose}
        </FileButton>
      </div>
    </>
  );
}
