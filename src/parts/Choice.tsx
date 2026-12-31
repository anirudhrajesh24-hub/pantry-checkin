import { type SelectHTMLAttributes, useId } from 'react';
import './Choice.css';

interface Props extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
}

/** Pick one from a list. Looks like a text box so a form reads as one piece. */
export function Choice({ label, children, ...rest }: Props) {
  const id = useId();
  return (
    <div className="choice">
      <label htmlFor={id}>{label}</label>
      <select id={id} {...rest}>
        {children}
      </select>
    </div>
  );
}
