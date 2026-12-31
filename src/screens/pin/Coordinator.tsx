import { type ReactNode, useState } from 'react';
import { usePantry } from '../../pantryContext.ts';
import { Button } from '../../parts/Button.tsx';
import { Frame } from '../../parts/Frame.tsx';
import { go } from '../../route.ts';
import { useWords } from '../../words/index.ts';
import { PinEntry } from './PinEntry.tsx';
import { PRACTICE_PIN } from '../../demo/practice.ts';

/**
 * Asks for the PIN before showing what is inside. It forgets the PIN as soon as someone
 * goes back to check-in, because this whole part leaves the page.
 */
export function Coordinator({ children }: { children: ReactNode }) {
  const words = useWords().pin;
  const pantry = usePantry();
  const [open, setOpen] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);

  if (open) return children;

  const tryPin = async (pin: string) => {
    setProblem(null);
    if (await pantry.tryPin(pin)) setOpen(true);
    else setProblem(words.wrong);
  };
  return (
    <Frame>
      <PinEntry
        title={words.title}
        explained={
          pantry.which === 'practice' ? words.practicePin(PRACTICE_PIN) : undefined
        }
        problem={problem}
        action={words.open}
        onEnter={(pin) => void tryPin(pin)}
      >
        <Button icon="back" onClick={() => go('')}>
          {words.back}
        </Button>
      </PinEntry>
    </Frame>
  );
}
