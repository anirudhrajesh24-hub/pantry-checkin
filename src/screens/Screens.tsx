import { useRoute } from '../route.ts';
import { isFamilyId } from '../rules/familyId.ts';
import { CheckIn } from './checkin/CheckIn.tsx';
import { AddFamily } from './families/AddFamily.tsx';
import { AllCards } from './families/AllCards.tsx';
import { Families } from './families/Families.tsx';
import { FamilyPage } from './families/FamilyPage.tsx';
import { Reports } from './reports/Reports.tsx';
import { ThingsToTry } from './practice/ThingsToTry.tsx';
import { type ReactNode, useCallback } from 'react';
import { useLive } from '../data/useLive.ts';
import { SettingsContext, usePantry, useSettings } from '../pantryContext.ts';
import { useWords } from '../words/index.ts';
import { Coordinator } from './pin/Coordinator.tsx';
import { Settings } from './settings/Settings.tsx';
import { ChangePin } from './settings/ChangePin.tsx';
import { BringIn } from './bringin/BringIn.tsx';
import { Copies } from './copies/Copies.tsx';
import { Help } from './help/Help.tsx';
import { SignIn } from './hours/SignIn.tsx';
import { Extras } from './extras/Extras.tsx';
import { Hours } from './hours/Hours.tsx';
import { Day } from './day/Day.tsx';
import { Flyer } from './flyer/Flyer.tsx';
import { Stock } from './stock/Stock.tsx';
import { Home } from './home/Home.tsx';

function coordinatorScreen(screen: string, detail: string): ReactNode {
  switch (screen) {
    case 'families':
      if (detail === 'new') return <AddFamily />;
      if (isFamilyId(detail)) return <FamilyPage key={detail} id={detail} />;
      return <Families />;
    case 'bringin':
      return <BringIn />;
    case 'cards':
      return <AllCards importId={detail} />;
    case 'copies':
      return <Copies />;
    case 'reports':
      return <Reports />;
    case 'extras':
      if (detail === 'hours') return <Hours />;
      if (detail === 'flyer') return <Flyer />;
      if (detail === 'stock') return <Stock />;
      return <Extras />;
    case 'settings':
      return detail === 'pin' ? <ChangePin /> : <Settings />;
    default:
      return null;
  }
}

/** Every screen of an open pantry, picked by the address. */
function Screen() {
  const { screen, detail } = useRoute();
  const { volunteersAdd, extraTools } = useSettings();
  const forCoordinators = coordinatorScreen(screen, detail);
  if (forCoordinators) return <Coordinator>{forCoordinators}</Coordinator>;
  if (screen === 'add' && volunteersAdd) return <AddFamily volunteer />;
  if (screen === 'signin' && extraTools.includes('hours')) return <SignIn />;
  if (screen === 'day' && extraTools.includes('day')) return <Day />;
  if (screen === 'home') return <Home />;
  if (screen === 'help') return <Help topic={detail} />;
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
