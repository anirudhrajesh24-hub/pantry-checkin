import { useState } from 'react';
import { Button } from '../../parts/Button.tsx';
import { GoodNews } from '../../parts/GoodNews.tsx';
import { Notice } from '../../parts/Notice.tsx';
import { TextBox } from '../../parts/TextBox.tsx';
import { useWords } from '../../words/index.ts';
import type { PartProps } from './Settings.tsx';

export function PantryName({ settings, change }: PartProps) {
  const words = useWords();
  const [name, setName] = useState(settings.pantryName);
  const [result, setResult] = useState<'saved' | 'missing' | null>(null);
  const save = async () => {
    if (name.trim()) await change({ pantryName: name.trim() });
    setResult(name.trim() ? 'saved' : 'missing');
  };
  return (
    <form
      className="step"
      onSubmit={(event) => {
        event.preventDefault();
        void save();
      }}
    >
      <TextBox
        label={words.settings.newName}
        value={name}
        onChange={(event) => {
          setName(event.target.value);
          setResult(null);
        }}
      />
      {result === 'missing' && <Notice>{words.setup.nameMissing}</Notice>}
      {result === 'saved' && <GoodNews>{words.settings.saved}</GoodNews>}
      <div className="actions">
        <Button type="submit" look="main">
          {words.settings.save}
        </Button>
      </div>
    </form>
  );
}
