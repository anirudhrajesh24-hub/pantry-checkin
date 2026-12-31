import { Button } from '../../parts/Button.tsx';
import { countPeople, type Family } from '../../rules/types.ts';
import { useWords } from '../../words/index.ts';
import './FamilyFound.css';

interface Props {
  family: Family;
  onNotThisFamily: () => void;
}

/** Takes the place of the number pad once a family is found. */
export function FamilyFound({ family, onNotThisFamily }: Props) {
  const words = useWords();
  return (
    <div className="found">
      <p>{words.checkIn.familyNumber(family.id)}</p>
      <h1 className="found-name">{family.name}</h1>
      <p className="found-size">
        <strong>{words.people(countPeople(family.household))}</strong>
        <br />
        {words.household(family.household)}
      </p>
      {family.notes && <p className="found-notes">{family.notes}</p>}
      <div className="found-actions">
        <Button icon="back" onClick={onNotThisFamily}>
          {words.checkIn.notThisFamily}
        </Button>
      </div>
    </div>
  );
}
