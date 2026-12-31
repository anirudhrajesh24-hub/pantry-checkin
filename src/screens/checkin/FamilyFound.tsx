import { Button } from '../../parts/Button.tsx';
import { Notice } from '../../parts/Notice.tsx';
import { countPeople, type Family } from '../../rules/types.ts';
import { useWords } from '../../words/index.ts';
import { HouseholdPicture } from '../../parts/pictures/HouseholdPicture.tsx';
import { CardOnTable } from './CardOnTable.tsx';
import './FamilyFound.css';
import { useSettled } from './useSettled.ts';

interface Props {
  family: Family;
  /** Why this family should not check in right now, if there is a reason. */
  warning: string | null;
  onCheckIn: () => void;
  onNotThisFamily: () => void;
}

/** Takes the place of the number pad once a family is found. */
export function FamilyFound({ family, warning, onCheckIn, onNotThisFamily }: Props) {
  const words = useWords();
  const settled = useSettled();
  return (
    <div className="found">
      <CardOnTable top={<p>{words.checkIn.familyNumber(family.id)}</p>}>
        <h1 className="found-name">{family.name}</h1>
        <HouseholdPicture household={family.household} />
        <p className="found-size">
          <strong>{words.people(countPeople(family.household))}</strong>
          <br />
          {words.household(family.household)}
        </p>
        {family.notes && <p className="found-notes">{family.notes}</p>}
      </CardOnTable>
      <div className="found-actions">
        {warning && <Notice>{warning}</Notice>}
        {/* The main button is selected right away, so Enter or Space works. */}
        {warning ? (
          <>
            <Button look="main" huge icon="back" autoFocus onClick={onNotThisFamily}>
              {words.checkIn.goBack}
            </Button>
            <Button aria-disabled={!settled} onClick={() => settled && onCheckIn()}>
              {words.checkIn.checkInAnyway}
            </Button>
          </>
        ) : (
          <>
            <Button
              look="main"
              huge
              icon="check"
              autoFocus
              aria-disabled={!settled}
              onClick={() => settled && onCheckIn()}
            >
              {words.checkIn.checkIn}
            </Button>
            <Button icon="back" onClick={onNotThisFamily}>
              {words.checkIn.notThisFamily}
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
