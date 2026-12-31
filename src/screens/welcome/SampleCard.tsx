import { Barcode } from '../../parts/Barcode.tsx';
import { useWords } from '../../words/index.ts';
import '../../parts/FamilyCard.css';

/** The card a family would carry, with invented names. */
export function SampleCard() {
  const words = useWords();
  return (
    <div className="card" aria-hidden="true">
      <p className="card-pantry">Ferncliff Food Pantry</p>
      <p className="card-name">Rosa Maplewood</p>
      <p className="card-size">{words.people(4)}</p>
      <p className="card-number">1032</p>
      <Barcode text="1032" />
    </div>
  );
}
