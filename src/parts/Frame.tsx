import type { ReactNode } from 'react';
import './Frame.css';

interface Props {
  pantryName: string;
  /** Sits at the top right, across from the pantry name. */
  corner?: ReactNode;
  children: ReactNode;
}

export function Frame({ pantryName, corner, children }: Props) {
  return (
    <div className="frame">
      <header className="frame-top">
        <p className="frame-name">{pantryName}</p>
        {corner}
      </header>
      <main className="frame-main">{children}</main>
    </div>
  );
}
