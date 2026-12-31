import { Frame } from '../../parts/Frame.tsx';
import { Tabs } from '../../parts/Tabs.tsx';
import { useWords } from '../../words/index.ts';

export function Families() {
  const words = useWords();
  return (
    <Frame corner={<Tabs />}>
      <div className="page">
        <h1>{words.familyList.title}</h1>
      </div>
    </Frame>
  );
}
