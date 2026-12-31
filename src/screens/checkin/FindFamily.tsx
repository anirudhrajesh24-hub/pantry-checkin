import { useCallback, useState } from 'react';
import { useLive } from '../../data/useLive.ts';
import { usePantry, useSettings } from '../../pantryContext.ts';
import { Button } from '../../parts/Button.tsx';
import { TextBox } from '../../parts/TextBox.tsx';
import { lastFourOfPhone, searchFamilies } from '../../rules/search.ts';
import { countPeople, type Family } from '../../rules/types.ts';
import { useWords } from '../../words/index.ts';
import { go } from '../../route.ts';
import './FindFamily.css';

/** More than this and it is quicker to type another letter than to read the list. */
const MOST_SHOWN = 6;

interface Props {
  onPick: (id: string) => void;
  onBack: () => void;
}

export function FindFamily({ onPick, onBack }: Props) {
  const words = useWords();
  const pantry = usePantry();
  const { volunteersAdd } = useSettings();
  const [text, setText] = useState('');
  const askFamilies = useCallback(() => pantry.listFamilies(), [pantry]);
  const families = useLive(askFamilies) ?? [];
  const matches = searchFamilies(families, text);

  /** Enough to tell two families apart. Never the whole phone number or address. */
  const describe = (family: Family) => {
    const phone = lastFourOfPhone(family);
    return [
      words.people(countPeople(family.household)),
      phone && words.find.phoneEnds(phone),
      family.notComing && words.find.notComing,
    ]
      .filter(Boolean)
      .join(', ');
  };

  return (
    <div className="find">
      <div className="find-top">
        <h1>{words.find.title}</h1>
        <Button icon="back" onClick={onBack}>
          {words.find.back}
        </Button>
      </div>
      <TextBox
        label={words.find.label}
        autoFocus
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      <ul className="find-list">
        {matches.slice(0, MOST_SHOWN).map((family) => (
          <li key={family.id}>
            <button
              type="button"
              className="find-family"
              onClick={() => onPick(family.id)}
            >
              <strong>{family.name}</strong>
              <span>{describe(family)}</span>
            </button>
          </li>
        ))}
      </ul>
      <p role="status">
        {matches.length > MOST_SHOWN && words.find.more(matches.length - MOST_SHOWN)}
        {matches.length === 0 && text.trim().length > 2 && words.find.nobody}
      </p>
      {volunteersAdd && <Button onClick={() => go('add')}>{words.find.addNew}</Button>}
    </div>
  );
}
