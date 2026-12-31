import { useCallback } from 'react';
import { useLive } from '../data/useLive.ts';
import { usePantry } from '../pantryContext.ts';
import { go } from '../route.ts';
import { useToday } from '../useToday.ts';
import { useWords } from '../words/index.ts';
import { Button } from './Button.tsx';
import './CopyReminder.css';

/** Only for coordinators, so it never gets in the way of a check-in. */
export function CopyReminder() {
  const words = useWords().copies;
  const pantry = usePantry();
  const today = useToday();
  const askDue = useCallback(() => pantry.copyIsDue(today), [pantry, today]);
  if (!useLive(askDue)) return null;
  return (
    <div className="copy-reminder">
      <p>{words.reminder}</p>
      <Button onClick={() => go('copies')}>{words.reminderOpen}</Button>
    </div>
  );
}
