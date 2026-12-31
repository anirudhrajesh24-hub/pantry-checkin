import { useState } from 'react';
import { usePantry } from '../../pantryContext.ts';
import { Frame } from '../../parts/Frame.tsx';
import { Tabs } from '../../parts/Tabs.tsx';
import { toLocalDate } from '../../rules/dates.ts';
import type { Family, FamilyDetails } from '../../rules/types.ts';
import { useWords } from '../../words/index.ts';
import { FamilyForm } from './FamilyForm.tsx';
import { FamilySaved } from './FamilySaved.tsx';

export function AddFamily() {
  const words = useWords().familyForm;
  const pantry = usePantry();
  const [saved, setSaved] = useState<Family | null>(null);

  const save = async (details: FamilyDetails) =>
    setSaved(await pantry.addFamily(details, toLocalDate(new Date())));

  return (
    <Frame corner={<Tabs />}>
      <div className="page">
        {saved ? (
          <FamilySaved family={saved} onAddAnother={() => setSaved(null)} />
        ) : (
          <>
            <h1>{words.addTitle}</h1>
            <FamilyForm onSave={(details) => void save(details)} />
          </>
        )}
      </div>
    </Frame>
  );
}
