import { useState } from 'react';
import { usePantry } from '../../pantryContext.ts';
import { Button } from '../../parts/Button.tsx';
import { Notice } from '../../parts/Notice.tsx';
import { TextBox } from '../../parts/TextBox.tsx';
import { useWords } from '../../words/index.ts';
import { NewPin } from './NewPin.tsx';
import { RecoveryCode } from './RecoveryCode.tsx';
import { wrongMessage } from './wrongMessage.ts';

interface Props {
  onOpen: () => void;
  onBack: () => void;
}

/** The recovery code, then a new PIN, then a new code to print. */
export function ForgotPin({ onOpen, onBack }: Props) {
  const words = useWords();
  const pantry = usePantry();
  const [text, setText] = useState('');
  const [problem, setProblem] = useState<string | null>(null);
  const [codeWasRight, setCodeWasRight] = useState(false);
  const [newCode, setNewCode] = useState<string | null>(null);

  if (newCode) return <RecoveryCode code={newCode} onDone={onOpen} />;
  if (codeWasRight) {
    return (
      <NewPin
        onDone={(pin) => void pantry.setLock(pin).then(setNewCode)}
        onBack={onBack}
      />
    );
  }

  const tryCode = async () => {
    const attempt = await pantry.tryRecoveryCode(text, new Date());
    if (attempt.opened) setCodeWasRight(true);
    else if (attempt.waitUntil) setProblem(wrongMessage(words, attempt.waitUntil));
    else setProblem(words.recovery.wrong);
  };
  return (
    <form
      className="page"
      onSubmit={(event) => {
        event.preventDefault();
        void tryCode();
      }}
    >
      <h1>{words.recovery.forgotTitle}</h1>
      <TextBox
        label={words.recovery.type}
        hint={words.recovery.typeHint}
        autoFocus
        autoCapitalize="characters"
        value={text}
        onChange={(event) => {
          setText(event.target.value);
          setProblem(null);
        }}
      />
      {problem && <Notice>{problem}</Notice>}
      <div className="actions">
        <Button type="submit" look="main">
          {words.setup.next}
        </Button>
        <Button icon="back" onClick={onBack}>
          {words.setup.back}
        </Button>
      </div>
    </form>
  );
}
