import { useEffect, useState } from 'react';
import { openPractice, type Pantry } from './data/index.ts';
import { PantryContext } from './pantryContext.ts';
import { Frame } from './parts/Frame.tsx';
import { useRoute } from './route.ts';
import { CheckIn } from './screens/checkin/CheckIn.tsx';
import { Families } from './screens/families/Families.tsx';
import { useWords } from './words/index.ts';
import { AddFamily } from './screens/families/AddFamily.tsx';
import { FamilyPage } from './screens/families/FamilyPage.tsx';
import { isFamilyId } from './rules/familyId.ts';
import { AllCards } from './screens/families/AllCards.tsx';
import { Reports } from './screens/reports/Reports.tsx';

export function App() {
  const words = useWords();
  const { screen, detail } = useRoute();
  const [pantry, setPantry] = useState<Pantry | null>(null);

  // Until there is a setup screen, the site always opens the practice pantry.
  useEffect(() => {
    void openPractice(new Date()).then(setPantry);
  }, []);

  if (!pantry) {
    return (
      <Frame>
        <p role="status">{words.oneMoment}</p>
      </Frame>
    );
  }

  return (
    <PantryContext value={pantry}>
      {screen === 'families' && detail === 'new' && <AddFamily />}
      {screen === 'families' && isFamilyId(detail) && (
        <FamilyPage key={detail} id={detail} />
      )}
      {screen === 'families' && !detail && <Families />}
      {screen === 'reports' && <Reports />}
      {screen === 'cards' && <AllCards />}
      {['', 'checkin'].includes(screen) && <CheckIn startWith={detail} />}
    </PantryContext>
  );
}
