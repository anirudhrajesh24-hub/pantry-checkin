import type { Family } from '../../rules/types.ts';
import { useWords } from '../../words/index.ts';
import { CardOnTable } from './CardOnTable.tsx';
import './CheckedIn.css';

/** Takes the place of the number, while the number pad stays ready for the next family. */
export function CheckedIn({ family }: { family: Family }) {
  const words = useWords().checkIn;
  return (
    <CardOnTable top={<p>{words.familyNumber(family.id)}</p>}>
      <svg className="checkedin-mark" viewBox="0 0 80 80" aria-hidden="true">
        <circle cx="40" cy="40" r="40" />
        <path d="M23 41.5 35 53.5 58 28.5" pathLength="1" />
      </svg>
      <h1>{words.checkedIn}</h1>
      <p className="checkedin-name">{family.name}</p>
    </CardOnTable>
  );
}
