import { useId } from 'react';
import './Pick.css';

interface Props<T extends string> {
  question: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}

/** Pick exactly one. Every answer is in sight, unlike a list that has to be opened. */
export function Pick<T extends string>({ question, options, value, onChange }: Props<T>) {
  const name = useId();
  return (
    <fieldset className="pick">
      <legend>{question}</legend>
      {options.map((option) => (
        <label key={option.value} className="pick-option">
          <input
            type="radio"
            name={name}
            checked={option.value === value}
            onChange={() => onChange(option.value)}
          />
          {option.label}
        </label>
      ))}
    </fieldset>
  );
}
