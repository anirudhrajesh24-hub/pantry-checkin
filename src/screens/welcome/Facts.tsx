import { BarChart } from '../../parts/BarChart.tsx';
import { Icon } from '../../parts/Icon.tsx';
import { useWords } from '../../words/index.ts';
import { SampleCard } from './SampleCard.tsx';
import './Facts.css';

/** Invented visits for a month of Tuesdays and Thursdays. */
const VISITS = [
  [3, 41],
  [5, 47],
  [10, 57],
  [12, 51],
  [17, 48],
  [19, 53],
  [24, 44],
  [26, 60],
].map(([day, value]) => ({ label: String(day), value: value! }));

/** For someone deciding whether to try it. Each picture is a real piece of the site. */
export function Facts() {
  const { welcome: words, reports } = useWords();
  return (
    <section className="facts" aria-labelledby="facts-title">
      <h2 id="facts-title">{words.factsTitle}</h2>
      <article className="fact fact-report">
        <h3>{words.reportFact}</h3>
        <p>{words.reportFactMore}</p>
        <div>
          <strong>{reports.byDay}</strong>
          <BarChart bars={VISITS} spoken={words.sampleChart} />
        </div>
      </article>
      <article className="fact fact-cards">
        <h3>{words.cardsFact}</h3>
        <p>{words.cardsFactMore}</p>
        <SampleCard />
      </article>
      <article className="fact fact-private">
        <Icon name="lock" />
        <h3>{words.privateFact}</h3>
        <p>{words.privateFactMore}</p>
      </article>
      <p className="facts-note">{words.madeUp}</p>
    </section>
  );
}
