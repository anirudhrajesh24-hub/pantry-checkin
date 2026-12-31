import type { Family } from '../../rules/types.ts';
import './FamilyFound.css';

/** Takes the place of the number pad once a family is found. */
export function FamilyFound({ family }: { family: Family }) {
  return (
    <div className="found">
      <h1 className="found-name">{family.name}</h1>
    </div>
  );
}
