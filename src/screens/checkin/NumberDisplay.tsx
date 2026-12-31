import { ID_LENGTH } from '../../rules/familyId.ts';
import './NumberDisplay.css';

/** Four boxes that fill in as the number is typed. */
export function NumberDisplay({ digits }: { digits: string }) {
  return (
    // Hidden from screen readers, because the status message reads the digits aloud.
    <div className="digits" aria-hidden="true">
      {Array.from({ length: ID_LENGTH }, (_, place) => (
        <span
          key={place}
          className={`digit${place === digits.length ? ' digit-next' : ''}`}
          data-testid="digit"
        >
          {digits[place]}
        </span>
      ))}
    </div>
  );
}
