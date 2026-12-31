import { type ReactNode, use } from 'react';
import { useWords } from '../words/index.ts';
import { PantryContext, useSettings } from '../pantryContext.ts';
import { PracticeBand } from './PracticeBand.tsx';
import { go } from '../route.ts';
import { Button } from './Button.tsx';
import { Food } from './pictures/Food.tsx';
import './Frame.css';

interface Props {
  /** Sits at the top right, across from the pantry name. */
  corner?: ReactNode;
  /** Runs across the page under the top line. */
  notice?: ReactNode;
  /** Read aloud by screen readers whenever it changes. */
  spoken?: string;
  children: ReactNode;
}

export function Frame({ corner, notice, spoken, children }: Props) {
  const words = useWords();
  const pantry = use(PantryContext);
  const { pantryName } = useSettings();
  return (
    <div className="frame">
      {pantry?.which === 'practice' && (
        <section className="frame-band" aria-label={words.practice.bandLabel}>
          <PracticeBand />
          <Button onClick={() => go('practice')}>{words.practice.open}</Button>
        </section>
      )}
      <header className="frame-top">
        <p className="frame-name">
          <Food name="apple" />
          <span>{pantryName || words.siteName}</span>
        </p>
        {corner}
      </header>
      {words.draft && (
        <aside className="frame-draft">
          <p>{words.draft}</p>
        </aside>
      )}
      {notice}
      <p className="unseen" role="status">
        {spoken}
      </p>
      <main className="frame-main">{children}</main>
    </div>
  );
}
