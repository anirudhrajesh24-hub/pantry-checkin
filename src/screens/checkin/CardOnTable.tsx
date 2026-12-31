import type { ReactNode } from 'react';
import './CardOnTable.css';

interface Props {
  /** The strip across the top. On a real card this is where the pantry's name is. */
  top: ReactNode;
  children: ReactNode;
}

/**
 * The family's card, drawn on the screen. It fills in the way the real one reads: first
 * the number, then who they are, then a stamp. That is the whole check-in in one picture.
 */
export function CardOnTable({ top, children }: Props) {
  return (
    <div className="idcard">
      <div className="idcard-top">{top}</div>
      <div className="idcard-body">{children}</div>
    </div>
  );
}
