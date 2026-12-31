import { countPeople, type Family } from '../rules/types.ts';
import { useWords } from '../words/index.ts';
import { Barcode } from './Barcode.tsx';
import { PracticeBand } from './PracticeBand.tsx';
import { useSettings } from '../pantryContext.ts';
import { formatOpenTimes } from '../words/format.ts';
import './FamilyCard.css';

/** A card the size of a business card, 3.5 by 2 inches, for a wallet. */
export function FamilyCard({ family }: { family: Family }) {
  const words = useWords();
  const settings = useSettings();
  const openTimes = formatOpenTimes(words, settings);
  return (
    <article className="card">
      <PracticeBand />
      <p className="card-pantry">{settings.pantryName}</p>
      <p className="card-name">{family.name}</p>
      <p className="card-size">{words.people(countPeople(family.household))}</p>
      <p className="card-number">{family.id}</p>
      <Barcode text={family.id} />
      {openTimes && <p className="card-open">{openTimes}</p>}
    </article>
  );
}
