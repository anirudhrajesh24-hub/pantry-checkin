import type { ReactNode } from 'react';
import { useWords } from '../../words/index.ts';

/** One closed line until it is pressed, so the page stays short. */
export function Part({
  title,
  now,
  children,
}: {
  title: string;
  now?: string;
  children: ReactNode;
}) {
  const words = useWords().settings;
  return (
    <details className="setting">
      <summary>
        <span className="setting-title">{title}</span>
        {now && <span>{now}</span>}
        <span className="setting-press">{words.change}</span>
        <span className="setting-press">{words.close}</span>
      </summary>
      <div className="setting-inside">{children}</div>
    </details>
  );
}
