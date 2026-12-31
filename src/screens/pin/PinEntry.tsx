import { type ReactNode, useState } from 'react';
import { Button } from '../../parts/Button.tsx';
import { Notice } from '../../parts/Notice.tsx';
import { isPin } from '../../rules/pin.ts';
import { useWords } from '../../words/index.ts';
import { NumberPad } from '../checkin/NumberPad.tsx';
import { useNumberKeys } from '../checkin/useNumberKeys.ts';
import './PinEntry.css';

const LONGEST = 6;

interface Props {
  title: string;
  explained?: string;
  /** What went wrong last time, if anything. */
  problem?: string | null;
  action: string;
  onEnter: (pin: string) => void;
  /** More buttons to sit under the main one. */
  children?: ReactNode;
}

/** Types a PIN on the same number pad as check-in, with dots in place of the digits. */
export function PinEntry(props: Props) {
  const { title, explained, problem, action, onEnter, children } = props;
  const words = useWords().pin;
  const [pin, setPin] = useState('');
  const [tooShort, setTooShort] = useState(false);

  const enter = () => {
    if (isPin(pin)) onEnter(pin);
    setTooShort(!isPin(pin));
    setPin('');
  };
  const keys = {
    onDigit: (digit: string) => {
      setTooShort(false);
      setPin((typed) => (typed + digit).slice(0, LONGEST));
    },
    onBack: () => setPin((typed) => typed.slice(0, -1)),
    onClear: () => setPin(''),
  };
  useNumberKeys(true, keys);

  return (
    <form
      className="pin"
      onSubmit={(event) => {
        event.preventDefault();
        enter();
      }}
    >
      <div className="pin-words">
        <h1>{title}</h1>
        {explained && <p>{explained}</p>}
        <p className="pin-dots" aria-hidden="true">
          {'●'.repeat(pin.length)}
        </p>
        <p className="unseen" role="status">
          {words.typed(pin.length)}
        </p>
        {tooShort && <Notice>{words.tooShort}</Notice>}
        {problem && !tooShort && pin === '' && <Notice>{problem}</Notice>}
        <div className="actions">
          {/* Selected right away, so Enter works after typing on a keyboard. */}
          <Button type="submit" look="main" autoFocus>
            {action}
          </Button>
          {children}
        </div>
      </div>
      <NumberPad {...keys} />
    </form>
  );
}
