import './DoneMark.css';

/** A check mark in a circle that draws itself once. The words beside it say what is done. */
export function DoneMark() {
  return (
    <svg className="donemark" viewBox="0 0 80 80" aria-hidden="true">
      <circle cx="40" cy="40" r="40" />
      <path d="M23 41.5 35 53.5 58 28.5" pathLength="1" />
    </svg>
  );
}
