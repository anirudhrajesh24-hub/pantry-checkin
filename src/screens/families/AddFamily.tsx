import { useState } from 'react';
import { usePantry } from '../../pantryContext.ts';
import { Frame } from '../../parts/Frame.tsx';
import { Tabs } from '../../parts/Tabs.tsx';
import { toLocalDate } from '../../rules/dates.ts';
import type { Family, FamilyDetails } from '../../rules/types.ts';
import { useWords } from '../../words/index.ts';
import { FamilyForm } from './FamilyForm.tsx';
import { FamilySaved } from './FamilySaved.tsx';
import { Button } from '../../parts/Button.tsx';
import { go } from '../../route.ts';

/** Volunteers get the same form without the way to the coordinator screens. */
export function AddFamily({ volunteer = false }: { volunteer?: boolean }) {
  const { familyForm: words, tabs } = useWords();
  const pantry = usePantry();
  const [saved, setSaved] = useState<Family | null>(null);

  const save = async (details: FamilyDetails) =>
    setSaved(await pantry.addFamily(details, toLocalDate(new Date())));

  const backToCheckIn = (
    <Button icon="back" onClick={() => go('')}>
      {tabs.checkIn}
    </Button>
  );
  return (
    <Frame corner={volunteer ? backToCheckIn : <Tabs />}>
      <div className="page">
        {saved ? (
          <FamilySaved family={saved} onAddAnother={() => setSaved(null)} />
        ) : (
          <>
            <h1>{words.addTitle}</h1>
            <FamilyForm onSave={save} />
          </>
        )}
      </div>
    </Frame>
  );
}
