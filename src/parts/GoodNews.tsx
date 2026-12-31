import type { ReactNode } from 'react';
import { Icon } from './Icon.tsx';
import './GoodNews.css';

/** Says that something worked. A check mark and words, not only the color green. */
export function GoodNews({ children }: { children: ReactNode }) {
  return (
    <div className="goodnews" role="status">
      <Icon name="check" />
      <div>{children}</div>
    </div>
  );
}
