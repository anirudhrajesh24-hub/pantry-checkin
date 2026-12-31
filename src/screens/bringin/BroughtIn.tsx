import { Button } from '../../parts/Button.tsx';
import { GoodNews } from '../../parts/GoodNews.tsx';
import type { LastImport } from '../../data/index.ts';
import { go } from '../../route.ts';
import { useWords } from '../../words/index.ts';

export function BroughtIn({ last }: { last: LastImport }) {
  const words = useWords().bringIn;
  return (
    <>
      <GoodNews>{words.done(last.families)}</GoodNews>
      <div className="actions">
        <Button look="main" icon="print" onClick={() => go('cards', last.id)}>
          {words.printCards}
        </Button>
        <Button onClick={() => go('families')}>{words.seeFamilies}</Button>
      </div>
    </>
  );
}
