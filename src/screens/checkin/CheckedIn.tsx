import { Icon } from '../../parts/Icon.tsx';
import type { Family } from '../../rules/types.ts';
import { useWords } from '../../words/index.ts';
import './CheckedIn.css';

/** Takes the place of the number, while the number pad stays ready for the next family. */
export function CheckedIn({ family }: { family: Family }) {
  const words = useWords().checkIn;
  return (
    <div className="checkedin">
      <h1 className="checkedin-title">
        <Icon name="check" />
        {words.checkedIn}
      </h1>
      <p className="checkedin-name">{family.name}</p>
    </div>
  );
}
