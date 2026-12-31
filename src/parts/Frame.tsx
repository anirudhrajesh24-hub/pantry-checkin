import { type ReactNode, use } from 'react';
import { useWords } from '../words/index.ts';
import { PantryContext } from '../pantryContext.ts';
import './Frame.css';

interface Props {
  /** Sits at the top right, across from the pantry name. */
  corner?: ReactNode;
  children: ReactNode;
}

export function Frame({ corner, children }: Props) {
  const words = useWords();
  const pantry = use(PantryContext);
  return (
    <div className="frame">
      <header className="frame-top">
        <p className="frame-name">{pantry ? words.practiceName : words.siteName}</p>
        {corner}
      </header>
      <main className="frame-main">{children}</main>
    </div>
  );
}
