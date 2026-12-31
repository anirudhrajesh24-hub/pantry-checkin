import type { Family } from '../rules/types.ts';
import { FamilyCard } from './FamilyCard.tsx';
import './PrintCards.css';
import { PrintNow } from './PrintNow.tsx';

export function PrintCards({
  families,
  onDone,
}: {
  families: Family[];
  onDone: () => void;
}) {
  return (
    <PrintNow onDone={onDone}>
      <div className="card-page">
        {families.map((family) => (
          <FamilyCard key={family.id} family={family} />
        ))}
      </div>
    </PrintNow>
  );
}
