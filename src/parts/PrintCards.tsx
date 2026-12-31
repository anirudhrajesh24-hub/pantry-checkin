import type { Family } from '../rules/types.ts';
import { FamilyCard } from './FamilyCard.tsx';
import './PrintCards.css';
import { PrintNow } from './PrintNow.tsx';

export const CARDS_PER_PAGE = 10;

interface Props {
  families: Family[];
  onDone: () => void;
}

export function PrintCards({ families, onDone }: Props) {
  const pages = Array.from(
    { length: Math.ceil(families.length / CARDS_PER_PAGE) },
    (_, page) => families.slice(page * CARDS_PER_PAGE, (page + 1) * CARDS_PER_PAGE),
  );
  return (
    <PrintNow onDone={onDone}>
      {pages.map((page) => (
        <div key={page[0]?.id} className="card-page">
          {page.map((family) => (
            <FamilyCard key={family.id} family={family} />
          ))}
        </div>
      ))}
    </PrintNow>
  );
}
