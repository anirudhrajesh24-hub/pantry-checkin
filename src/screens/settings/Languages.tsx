import { useId, useState } from 'react';
import { useWords } from '../../words/index.ts';
import type { PartProps } from './Settings.tsx';

/** Turns lines into a list, without blanks or repeats. */
const toList = (text: string) => [
  ...new Set(
    text
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean),
  ),
];

export function Languages({ settings, change }: PartProps) {
  const words = useWords().settings;
  const id = useId();
  const [text, setText] = useState(settings.languages.join('\n'));
  return (
    <div className="textbox">
      <label htmlFor={id}>{words.languagesExplained}</label>
      <textarea
        id={id}
        rows={8}
        value={text}
        onChange={(event) => {
          setText(event.target.value);
          void change({ languages: toList(event.target.value) });
        }}
      />
    </div>
  );
}
