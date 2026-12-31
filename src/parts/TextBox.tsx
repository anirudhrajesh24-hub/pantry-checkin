import { type InputHTMLAttributes, type Ref, useId } from 'react';
import './TextBox.css';

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  /** A few words under the label, only when they are needed. */
  hint?: string;
  ref?: Ref<HTMLInputElement>;
}

export function TextBox({ label, hint, ...rest }: Props) {
  const id = useId();
  return (
    <div className="textbox">
      <label htmlFor={id}>{label}</label>
      {hint && <p id={`${id}-hint`}>{hint}</p>}
      <input
        id={id}
        aria-describedby={hint && `${id}-hint`}
        // Families' details should not turn up later as suggestions on this device.
        autoComplete="off"
        spellCheck={false}
        {...rest}
      />
    </div>
  );
}
