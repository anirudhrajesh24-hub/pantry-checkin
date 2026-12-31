import { Frame } from '../../parts/Frame.tsx';
import { Tabs } from '../../parts/Tabs.tsx';
import { useWords } from '../../words/index.ts';
import { Button } from '../../parts/Button.tsx';
import { go } from '../../route.ts';

export function Families() {
  const words = useWords();
  return (
    <Frame corner={<Tabs />}>
      <div className="page">
        <h1>{words.familyList.title}</h1>
        <div className="actions">
          <Button look="main" onClick={() => go('families', 'new')}>
            {words.familyList.add}
          </Button>
        </div>
      </div>
    </Frame>
  );
}
