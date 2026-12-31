import type { ReactNode } from 'react';
import { Icon } from './Icon.tsx';
import './Notice.css';

/** Something a person should read. It stays until they move on. */
export function Notice({ children }: { children: ReactNode }) {
  return (
    <div className="notice" role="alert">
      <Icon name="warning" />
      <div>{children}</div>
    </div>
  );
}
