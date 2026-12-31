import { useWords } from '../words/index.ts';
import './Stepper.css';

interface Props {
  label: string;
  /** Such as "0 to 17". */
  hint: string;
  value: number;
  onChange: (value: number) => void;
}

/** Large minus and plus buttons, so nobody has to type a number. */
export function Stepper({ label, hint, value, onChange }: Props) {
  const words = useWords().stepper;
  return (
    <div className="stepper" role="group" aria-label={`${label}, ${hint}`}>
      <p>
        <strong>{label}</strong>
        <br />
        {hint}
      </p>
      <div className="stepper-buttons">
        <button
          type="button"
          aria-label={words.less(label)}
          disabled={value === 0}
          onClick={() => onChange(value - 1)}
        >
          −
        </button>
        <output aria-live="polite">{value}</output>
        <button
          type="button"
          aria-label={words.more(label)}
          onClick={() => onChange(value + 1)}
        >
          +
        </button>
      </div>
    </div>
  );
}
