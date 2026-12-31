import { type SubmitEvent, useState } from 'react';
import { Stepper } from '../../parts/Stepper.tsx';
import { TextBox } from '../../parts/TextBox.tsx';
import { ageRange } from '../../rules/ages.ts';
import { useWords } from '../../words/index.ts';
import { Choice } from '../../parts/Choice.tsx';
import { Button } from '../../parts/Button.tsx';
import { Notice } from '../../parts/Notice.tsx';
import { countPeople, type FamilyDetails } from '../../rules/types.ts';
import './FamilyForm.css';

const EMPTY: FamilyDetails = {
  name: '',
  household: { adults: 0, children: 0, seniors: 0 },
  phone: '',
  address: '',
  language: '',
  notes: '',
};

/** A coordinator will be able to change this list in Settings. */
const LANGUAGES = [
  'English',
  'Spanish',
  'Haitian Creole',
  'Vietnamese',
  'Ukrainian',
  'Chinese',
  'Arabic',
];

const AGE_GROUPS = ['adults', 'children', 'seniors'] as const;

interface Props {
  onSave: (details: FamilyDetails) => void;
}

export function FamilyForm({ onSave }: Props) {
  const words = useWords().familyForm;
  const [details, setDetails] = useState(EMPTY);
  const change = (changes: Partial<FamilyDetails>) =>
    setDetails((now) => ({ ...now, ...changes }));

  // Nothing is pointed out until someone tries to save.
  const [tried, setTried] = useState(false);
  const nameMissing = tried && !details.name.trim();
  const peopleMissing = tried && countPeople(details.household) === 0;

  const save = (event: SubmitEvent) => {
    event.preventDefault();
    setTried(true);
    if (!details.name.trim() || countPeople(details.household) === 0) return;
    onSave({ ...details, name: details.name.trim() });
  };

  return (
    <form className="family-form" onSubmit={save} noValidate>
      <TextBox
        label={words.name}
        autoFocus
        aria-required
        value={details.name}
        onChange={(event) => change({ name: event.target.value })}
      />
      {nameMissing && <Notice>{words.nameMissing}</Notice>}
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
      {peopleMissing && <Notice>{words.peopleMissing}</Notice>}
      <p>{words.optional}</p>
      <div className="family-form-pair">
        <TextBox
          label={words.phone}
          type="tel"
          value={details.phone}
          onChange={(event) => change({ phone: event.target.value })}
        />
        <Choice
          label={words.language}
          value={details.language}
          onChange={(event) => change({ language: event.target.value })}
        >
          <option value="">{words.noLanguage}</option>
          {LANGUAGES.map((language) => (
            <option key={language}>{language}</option>
          ))}
        </Choice>
      </div>
      <TextBox
        label={words.address}
        value={details.address}
        onChange={(event) => change({ address: event.target.value })}
      />
      <TextBox
        label={words.notes}
        hint={words.notesHint}
        value={details.notes}
        onChange={(event) => change({ notes: event.target.value })}
      />
      <div className="actions">
        <Button type="submit" look="main">
          {words.save}
        </Button>
      </div>
    </form>
  );
}
