import type { ReactNode } from 'react';
import { Frame } from './Frame.tsx';
import { Tabs } from './Tabs.tsx';
import { CopyReminder } from './CopyReminder.tsx';

/** The frame around every coordinator screen. */
export function CoordinatorFrame({ children }: { children: ReactNode }) {
  return (
    <Frame corner={<Tabs />} notice={<CopyReminder />}>
      {children}
    </Frame>
  );
}
