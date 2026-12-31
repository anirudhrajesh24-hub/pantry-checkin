import { useWords } from '../../words/index.ts';
import './NumberPad.css';

interface Props {
  onDigit: (digit: string) => void;
  onBack: () => void;
  onClear: () => void;
  /** Lets a keyboard or scanner carry on while the keys on screen wait a moment. */
  resting?: boolean;
}

const DIGITS = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];

export function NumberPad({ onDigit, onBack, onClear, resting }: Props) {
  const words = useWords().numberPad;

  const key = (label: string, press: () => void, extra = '') => (
    <button
      key={label}
      type="button"
      className={`key ${extra}`}
      aria-disabled={resting}
      onClick={() => !resting && press()}
      // Keeps the last key pressed from staying selected. Otherwise the Enter that a
      // scanner sends would press that key again.
      onPointerDown={(event) => event.preventDefault()}
      onMouseDown={(event) => event.preventDefault()}
    >
      {label}
    </button>
  );

  return (
    <div className="pad" role="group" aria-label={words.label}>
      {DIGITS.map((digit) => key(digit, () => onDigit(digit)))}
      {key(words.clear, onClear, 'key-word')}
      {key('0', () => onDigit('0'))}
      {key(words.back, onBack, 'key-word')}
    </div>
  );
}
