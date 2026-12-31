import { useState } from 'react';
import { TextBox } from '../../parts/TextBox.tsx';
import { useWords } from '../../words/index.ts';

export function FamilyForm() {
  const words = useWords().familyForm;
  const [name, setName] = useState('');
  return (
    <form className="family-form">
      <TextBox
        label={words.name}
        autoFocus
        value={name}
        onChange={(event) => setName(event.target.value)}
      />
    </form>
  );
}
