import { useState } from 'react';
import { Button } from '../../parts/Button.tsx';
import { useWords } from '../../words/index.ts';
import { PinEntry } from './PinEntry.tsx';

interface Props {
  onDone: (pin: string) => void;
  onBack: () => void;
}

/** Asks for a new PIN twice, because nobody can see what they typed. */
export function NewPin({ onDone, onBack }: Props) {
  const words = useWords();
  const [first, setFirst] = useState<string | null>(null);
  const [different, setDifferent] = useState(false);

  if (first === null) {
    return (
      <PinEntry
        key="first"
        title={words.pin.chooseTitle}
        explained={words.pin.chooseExplained}
        problem={different ? words.pin.different : null}
        action={words.setup.next}
        onEnter={setFirst}
      >
        <Button icon="back" onClick={onBack}>
          {words.setup.back}
        </Button>
      </PinEntry>
    );
  }
  return (
    <PinEntry
      key="again"
      title={words.pin.againTitle}
      action={words.pin.save}
      onEnter={(pin) => {
        if (pin === first) onDone(pin);
        setDifferent(pin !== first);
        setFirst(null);
      }}
    />
  );
}
