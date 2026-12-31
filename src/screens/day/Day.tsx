import { useCallback } from 'react';
import { useLive } from '../../data/useLive.ts';
import { usePantry } from '../../pantryContext.ts';
import { BarChart } from '../../parts/BarChart.tsx';
import { Button } from '../../parts/Button.tsx';
import { Frame } from '../../parts/Frame.tsx';
import { go } from '../../route.ts';
import { averageSeconds, familiesByHour } from '../../rules/day.ts';
import { useToday } from '../../useToday.ts';
import { formatDay, formatHour } from '../../words/format.ts';
import { useWords } from '../../words/index.ts';
import { Line } from './Line.tsx';
import './Day.css';

/** How today is going. It names nobody, so a volunteer can have it open. */
export function Day() {
  const words = useWords();
  const pantry = usePantry();
  const today = useToday();
  const ask = useCallback(() => pantry.listVisits(today, today), [pantry, today]);
  const visits = useLive(ask);
  const hours = familiesByHour(visits ?? []);
  const seconds = averageSeconds(visits ?? []);

  return (
    <Frame
      corner={
        <Button icon="home" onClick={() => go('home')}>
          {words.home.open}
        </Button>
      }
    >
      <div className="page">
        <h1>{formatDay(words, today)}</h1>
        <Line />
        {visits && hours.length === 0 && <p>{words.day.nobodyYet}</p>}
        {hours.length > 0 && (
          <section className="step">
            <h2>{words.day.byHour}</h2>
            <BarChart
              spoken={words.day.chartLabel}
              narrowestLabel={66}
              bars={hours.map(({ hour, families }) => ({
                label: formatHour(words, hour),
                value: families,
              }))}
            />
            <details className="chart-table">
              <summary>{words.day.showTable}</summary>
              <table className="table">
                <thead>
                  <tr>
                    <th scope="col">{words.day.hour}</th>
                    <th scope="col">{words.day.families}</th>
                  </tr>
                </thead>
                <tbody>
                  {hours.map(({ hour, families }) => (
                    <tr key={hour}>
                      <th scope="row">{formatHour(words, hour)}</th>
                      <td>{families}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </details>
          </section>
        )}
        {seconds !== null && (
          <section>
            <h2>
              {words.day.average}: {words.day.seconds(seconds)}
            </h2>
            <p>{words.day.averageMeaning}</p>
          </section>
        )}
      </div>
    </Frame>
  );
}
