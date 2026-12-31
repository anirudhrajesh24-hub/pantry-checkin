import { useSyncExternalStore } from 'react';
import { Button } from '../../parts/Button.tsx';
import { updates } from '../../updates.ts';
import { useWords } from '../../words/index.ts';

/** The only place that can reload the page for a new version. */
export function NewVersion() {
  const words = useWords().settings;
  const ready = useSyncExternalStore(updates.listen, updates.isReady);
  if (!ready) return null;
  return (
    <section className="step">
      <p>{words.newVersion}</p>
      <div className="actions">
        <Button onClick={() => void updates.start()}>{words.updateNow}</Button>
      </div>
    </section>
  );
}
