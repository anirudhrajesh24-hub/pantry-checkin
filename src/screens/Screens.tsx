import { useRoute } from '../route.ts';
import { isFamilyId } from '../rules/familyId.ts';
import { CheckIn } from './checkin/CheckIn.tsx';
import { AddFamily } from './families/AddFamily.tsx';
import { AllCards } from './families/AllCards.tsx';
import { Families } from './families/Families.tsx';
import { FamilyPage } from './families/FamilyPage.tsx';
import { Reports } from './reports/Reports.tsx';

/** Every screen of an open pantry, picked by the address. */
export function Screens() {
  const { screen, detail } = useRoute();
  if (screen === 'families') {
    if (detail === 'new') return <AddFamily />;
    if (isFamilyId(detail)) return <FamilyPage key={detail} id={detail} />;
    return <Families />;
  }
  if (screen === 'reports') return <Reports />;
  if (screen === 'cards') return <AllCards />;
  // An address we don't know is safest treated as the check-in screen.
  return <CheckIn startWith={isFamilyId(detail) ? detail : ''} />;
}
