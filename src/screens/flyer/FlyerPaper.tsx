import { useSettings } from '../../pantryContext.ts';
import { GroceryBag } from '../../parts/pictures/GroceryBag.tsx';
import { PracticeBand } from '../../parts/PracticeBand.tsx';
import type { LocalDate } from '../../rules/types.ts';
import { formatDay } from '../../words/format.ts';
import { useWords } from '../../words/index.ts';
import './FlyerPaper.css';

interface Props {
  days: LocalDate[];
  hours: string;
}

/** One page to tape on a door. Large enough to read from a few steps away. */
export function FlyerPaper({ days, hours }: Props) {
  const words = useWords();
  const { pantryName, place } = useSettings();
  return (
    <article className="flyer">
      <PracticeBand />
      <header>
        <GroceryBag />
        <h1>{pantryName}</h1>
      </header>
      <h2>{words.flyer.comeOn}</h2>
      <ul>
        {days.map((day) => (
          <li key={day}>{formatDay(words, day)}</li>
        ))}
      </ul>
      <p className="flyer-hours">{hours}</p>
      {place && <p className="flyer-place">{place}</p>}
    </article>
  );
}
