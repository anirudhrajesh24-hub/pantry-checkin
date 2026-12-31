import { useRoute } from '../route.ts';
import { isFamilyId } from '../rules/familyId.ts';
import { CheckIn } from './checkin/CheckIn.tsx';
import { AddFamily } from './families/AddFamily.tsx';
import { AllCards } from './families/AllCards.tsx';
import { Families } from './families/Families.tsx';
import { FamilyPage } from './families/FamilyPage.tsx';
import { Reports } from './reports/Reports.tsx';
import { ThingsToTry } from './practice/ThingsToTry.tsx';
import { useCallback } from 'react';
import { useLive } from '../data/useLive.ts';
import { SettingsContext, usePantry } from '../pantryContext.ts';
import { useWords } from '../words/index.ts';

/** Every screen of an open pantry, picked by the address. */
function Screen() {
  const { screen, detail } = useRoute();
  if (screen === 'families') {
    if (detail === 'new') return <AddFamily />;
    if (isFamilyId(detail)) return <FamilyPage key={detail} id={detail} />;
    return <Families />;
  }
  if (screen === 'reports') return <Reports />;
  if (screen === 'cards') return <AllCards />;
  if (screen === 'practice') return <ThingsToTry />;
  // An address we don't know is safest treated as the check-in screen.
  return <CheckIn startWith={isFamilyId(detail) ? detail : ''} />;
}

export function Screens() {
  const words = useWords();
  const pantry = usePantry();
  const askSettings = useCallback(() => pantry.getSettings(), [pantry]);
  const settings = useLive(askSettings);
  if (!settings) return <p role="status">{words.oneMoment}</p>;
  return (
    <SettingsContext value={settings}>
      <Screen />
    </SettingsContext>
  );
}
