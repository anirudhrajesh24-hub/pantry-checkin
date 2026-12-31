import { useRef, useState } from 'react';
import { Stepper } from '../../parts/Stepper.tsx';
import { TextBox } from '../../parts/TextBox.tsx';
import { ageRange } from '../../rules/ages.ts';
import { useWords } from '../../words/index.ts';
import { Choice } from '../../parts/Choice.tsx';
import { Button } from '../../parts/Button.tsx';
import { Notice } from '../../parts/Notice.tsx';
import { countPeople, type Family, type FamilyDetails } from '../../rules/types.ts';
import { usePantry, useSettings } from '../../pantryContext.ts';
import { findTwins } from '../../rules/search.ts';
import { HouseholdPicture } from '../../parts/pictures/HouseholdPicture.tsx';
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

interface Props {
  /** The family being changed. Leave it out to add a new one. */
  family?: Family;
  onSave: (details: FamilyDetails) => Promise<void>;
}

/** Only what the form can change, so saving never touches anything else. */
function tidied(details: FamilyDetails): FamilyDetails {
  const { name, household, phone, address, language, notes } = details;
  return { name: name.trim(), household, phone, address, language, notes };
}

export function FamilyForm({ family, onSave }: Props) {
  const words = useWords().familyForm;
  const [details, setDetails] = useState<FamilyDetails>(family ?? EMPTY);
  const change = (changes: Partial<FamilyDetails>) =>
    setDetails((now) => ({ ...now, ...changes }));

  const settings = useSettings();
  // A list that was brought in can have a language the pantry never set up.
  const languages = [...new Set([...settings.languages, family?.language ?? ''])].filter(
    Boolean,
  );
  const pantry = usePantry();
  const tidy = tidied(details);
  const [twins, setTwins] = useState<Family[]>([]);

  const saving = useRef(false);
  const nameBox = useRef<HTMLInputElement>(null);

  // Nothing is pointed out until someone tries to save.
  const [tried, setTried] = useState(false);
  const nameMissing = tried && !details.name.trim();
  const peopleMissing = tried && countPeople(details.household) === 0;

  const save = async () => {
    setTried(true);
    if (!tidy.name) nameBox.current?.focus();
    if (!tidy.name || countPeople(details.household) === 0) return;

    // A double tap on Save must not add the same family twice.
    if (saving.current) return;
    saving.current = true;
    const others = (await pantry.listFamilies()).filter(({ id }) => id !== family?.id);
    const found = findTwins(others, tidy.name, tidy.phone);
    if (found.length > 0) setTwins(found);
    else await onSave(tidy);
    saving.current = false;
  };

  const saveAnyway = async () => {
    if (saving.current) return;
    saving.current = true;
    await onSave(tidy);
    saving.current = false;
    setTwins([]);
  };

  if (twins.length > 0) {
    return (
      <>
        <Notice>
          <p>{words.maybeSame}</p>
          <ul>
            {twins.map(({ id, name }) => (
              <li key={id}>{words.sameFamily(id, name)}</li>
            ))}
          </ul>
        </Notice>
        <div className="actions">
          <Button look="main" icon="back" autoFocus onClick={() => setTwins([])}>
            {words.goBack}
          </Button>
          <Button onClick={() => void saveAnyway()}>
            {family ? words.saveChanges : words.saveAnyway}
          </Button>
        </div>
      </>
    );
  }

  return (
    <form
      className="family-form"
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        void save();
      }}
    >
      <TextBox
        label={words.name}
        autoFocus
        aria-required
        ref={nameBox}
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
        <HouseholdPicture household={details.household} />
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
          {languages.map((language) => (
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
          {family ? words.saveChanges : words.save}
        </Button>
      </div>
    </form>
  );
}
