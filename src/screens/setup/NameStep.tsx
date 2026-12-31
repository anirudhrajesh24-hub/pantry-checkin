import { useState } from 'react';
import { Button } from '../../parts/Button.tsx';
import { Notice } from '../../parts/Notice.tsx';
import { TextBox } from '../../parts/TextBox.tsx';
import { useWords } from '../../words/index.ts';

interface Props {
  name: string;
  onNext: (name: string) => void;
  onBack: () => void;
}

export function NameStep({ name, onNext, onBack }: Props) {
  const words = useWords().setup;
  const [text, setText] = useState(name);
  const [missing, setMissing] = useState(false);
  return (
    <form
      className="step"
      onSubmit={(event) => {
        event.preventDefault();
        if (text.trim()) onNext(text.trim());
        else setMissing(true);
      }}
    >
      <h1>{words.nameTitle}</h1>
      <TextBox
        label={words.nameLabel}
        autoFocus
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      {missing && !text.trim() && <Notice>{words.nameMissing}</Notice>}
      <div className="actions">
        <Button type="submit" look="main">
          {words.next}
        </Button>
        <Button icon="back" onClick={onBack}>
          {words.back}
        </Button>
      </div>
    </form>
  );
}
