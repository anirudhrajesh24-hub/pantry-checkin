import { Frame } from '../../parts/Frame.tsx';
import { Tabs } from '../../parts/Tabs.tsx';
import { useWords } from '../../words/index.ts';
import { FamilyForm } from './FamilyForm.tsx';

export function AddFamily() {
  const words = useWords().familyForm;
  return (
    <Frame corner={<Tabs />}>
      <div className="page">
        <h1>{words.addTitle}</h1>
        <FamilyForm onSave={() => {}} />
      </div>
    </Frame>
  );
}
