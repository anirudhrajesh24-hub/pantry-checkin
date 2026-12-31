import { Frame } from '../../parts/Frame.tsx';
import { Tabs } from '../../parts/Tabs.tsx';
import { useWords } from '../../words/index.ts';
import { Button } from '../../parts/Button.tsx';
import { go } from '../../route.ts';
import { useCallback, useState } from 'react';
import { useLive } from '../../data/useLive.ts';
import { usePantry } from '../../pantryContext.ts';
import { countPeople } from '../../rules/types.ts';
import { TextBox } from '../../parts/TextBox.tsx';
import { searchFamilies } from '../../rules/search.ts';
import './Families.css';

/** Drawing thousands of rows at once would make an older tablet stumble. */
const ROWS_AT_A_TIME = 40;

export function Families() {
  const words = useWords();
  const pantry = usePantry();
  const [rows, setRows] = useState(ROWS_AT_A_TIME);
  const askFamilies = useCallback(() => pantry.listFamilies(), [pantry]);
  const families = useLive(askFamilies);
  const [text, setText] = useState('');
  const all = families ?? [];
  const typed = text.trim();
  // A coordinator may be holding a card, so a number works here too.
  const byNumber = all.filter((family) => family.id === typed);
  const shown = typed ? [...new Set([...byNumber, ...searchFamilies(all, typed)])] : all;
  return (
    <Frame corner={<Tabs />}>
      <div className="page">
        <h1>{words.familyList.title}</h1>
        <div className="actions">
          <Button look="main" onClick={() => go('families', 'new')}>
            {words.familyList.add}
          </Button>
          <Button icon="print" onClick={() => go('cards')}>
            {words.familyList.printCards}
          </Button>
          <Button onClick={() => go('bringin')}>{words.familyList.bringIn}</Button>
        </div>
        <TextBox
          label={words.familyList.search}
          value={text}
          onChange={(event) => {
            setText(event.target.value);
            setRows(ROWS_AT_A_TIME);
          }}
        />
        {families && <p role="status">{words.families(shown.length)}</p>}
        <ul className="family-list">
          {shown.slice(0, rows).map((family) => (
            <li key={family.id}>
              <a className="family-row" href={`#families/${family.id}`}>
                <span>{family.id}</span>
                <strong>{family.name}</strong>
                <span>
                  {family.notComing
                    ? words.familyPage.isNotComing
                    : words.people(countPeople(family.household))}
                </span>
              </a>
            </li>
          ))}
        </ul>
        {shown.length > rows && (
          <Button onClick={() => setRows(rows + ROWS_AT_A_TIME)}>
            {words.familyList.more}
          </Button>
        )}
      </div>
    </Frame>
  );
}
