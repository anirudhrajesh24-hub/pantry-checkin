import { Icon } from '../../parts/Icon.tsx';
import type { Family } from '../../rules/types.ts';
import { useWords } from '../../words/index.ts';
import { CardOnTable } from './CardOnTable.tsx';
import './CheckedIn.css';

/** Takes the place of the number, while the number pad stays ready for the next family. */
export function CheckedIn({ family }: { family: Family }) {
  const words = useWords().checkIn;
  return (
    <CardOnTable top={<p>{words.familyNumber(family.id)}</p>}>
      <p className="checkedin-name">{family.name}</p>
      <h1 className="stamp">
        <Icon name="check" />
        {words.checkedIn}
      </h1>
    </CardOnTable>
  );
}
