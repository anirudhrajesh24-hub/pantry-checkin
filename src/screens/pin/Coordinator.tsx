import { type ReactNode, useState } from 'react';
import { usePantry } from '../../pantryContext.ts';
import { Button } from '../../parts/Button.tsx';
import { Frame } from '../../parts/Frame.tsx';
import { go } from '../../route.ts';
import { useWords } from '../../words/index.ts';
import { PinEntry } from './PinEntry.tsx';
import { PRACTICE_PIN } from '../../demo/practice.ts';
import { wrongMessage } from './wrongMessage.ts';
import { useIdle } from './useIdle.ts';
import { ForgotPin } from './ForgotPin.tsx';

const LOCK_AFTER_MINUTES = 10;

/**
 * Asks for the PIN before showing what is inside. It forgets the PIN as soon as someone
 * goes back to check-in, because this whole part leaves the page.
 */
export function Coordinator({ children }: { children: ReactNode }) {
  const words = useWords();
  const pantry = usePantry();
  const [open, setOpen] = useState(false);
  const [forgot, setForgot] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);

  useIdle(LOCK_AFTER_MINUTES, () => go(''));

  if (open) return children;

  if (forgot) {
    return (
      <Frame>
        <ForgotPin onOpen={() => setOpen(true)} onBack={() => setForgot(false)} />
      </Frame>
    );
  }

  const tryPin = async (pin: string) => {
    setProblem(null);
    const attempt = await pantry.tryPin(pin, new Date());
    if (attempt.opened) setOpen(true);
    else setProblem(wrongMessage(words, attempt.waitUntil));
  };
  return (
    <Frame>
      <PinEntry
        title={words.pin.title}
        explained={
          pantry.which === 'practice' ? words.pin.practicePin(PRACTICE_PIN) : undefined
        }
        problem={problem}
        action={words.pin.open}
        onEnter={(pin) => void tryPin(pin)}
      >
        <Button icon="back" onClick={() => go('')}>
          {words.pin.back}
        </Button>
        <Button onClick={() => setForgot(true)}>{words.pin.forgot}</Button>
      </PinEntry>
    </Frame>
  );
}
