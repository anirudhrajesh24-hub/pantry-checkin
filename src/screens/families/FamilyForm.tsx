import { useState } from 'react';
import type { FamilyDetails } from '../../data/families.ts';
import { Stepper } from '../../parts/Stepper.tsx';
import { TextBox } from '../../parts/TextBox.tsx';
import { ageRange } from '../../rules/ages.ts';
import { useWords } from '../../words/index.ts';
import './FamilyForm.css';

const EMPTY: FamilyDetails = {
  name: '',
  household: { adults: 0, children: 0, seniors: 0 },
  phone: '',
  address: '',
  language: '',
  notes: '',
};

const AGE_GROUPS = ['adults', 'children', 'seniors'] as const;

export function FamilyForm() {
  const words = useWords().familyForm;
  const [details, setDetails] = useState(EMPTY);
  const change = (changes: Partial<FamilyDetails>) =>
    setDetails((now) => ({ ...now, ...changes }));

  return (
    <form className="family-form">
      <TextBox
        label={words.name}
        autoFocus
        value={details.name}
        onChange={(event) => change({ name: event.target.value })}
      />
      <fieldset className="family-form-people">
        <legend>{words.people}</legend>
        {AGE_GROUPS.map((group) => (
          <Stepper
            key={group}
            label={words[group]}
            hint={words.ages(ageRange(group))}
            value={details.household[group]}
            onChange={(value) =>
              change({ household: { ...details.household, [group]: value } })
            }
          />
        ))}
      </fieldset>
    </form>
  );
}
