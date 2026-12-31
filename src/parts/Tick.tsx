import './Tick.css';

interface Props {
  label: string;
  ticked: boolean;
  onChange: (ticked: boolean) => void;
}

/** One yes or no. */
export function Tick({ label, ticked, onChange }: Props) {
  return (
    <label className="tick">
      <input
        type="checkbox"
        checked={ticked}
        onChange={(event) => onChange(event.target.checked)}
      />
      {label}
    </label>
  );
}
