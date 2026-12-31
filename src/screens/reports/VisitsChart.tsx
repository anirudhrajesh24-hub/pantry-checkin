import { BarChart } from '../../parts/BarChart.tsx';
import { barsFor } from '../../rules/chart.ts';
import { atNoon } from '../../rules/dates.ts';
import type { DayCount } from '../../rules/report.ts';
import { useWords } from '../../words/index.ts';
import { formatDay, formatMonth } from '../../words/format.ts';

export function VisitsChart({ days }: { days: DayCount[] }) {
  const words = useWords();
  const { each, bars } = barsFor(days);
  const label = (date: string) =>
    each === 'day'
      ? String(Number(date.slice(8)))
      : atNoon(date).toLocaleDateString(words.locale, { month: 'short' });
  return (
    <BarChart
      spoken={words.reports.chartLabel}
      bars={bars.map(({ date, visits }) => ({ label: label(date), value: visits }))}
    />
  );
}

/** The same numbers as the chart, for reading one by one or with a screen reader. */
export function VisitsTable({ days }: { days: DayCount[] }) {
  const words = useWords();
  const { each, bars } = barsFor(days);
  return (
    <details className="chart-table">
      <summary>{words.reports.showTable}</summary>
      <table className="table">
        <thead>
          <tr>
            <th scope="col">
              {each === 'day' ? words.reports.day : words.reports.monthOfYear}
            </th>
            <th scope="col">{words.reports.visits.label}</th>
          </tr>
        </thead>
        <tbody>
          {bars
            .filter((bar) => bar.visits > 0)
            .map((bar) => (
              <tr key={bar.date}>
                <th scope="row">
                  {each === 'day'
                    ? formatDay(words, bar.date)
                    : formatMonth(words, bar.date)}
                </th>
                <td>{bar.visits}</td>
              </tr>
            ))}
        </tbody>
      </table>
      <p>{words.reports.quietDays}</p>
    </details>
  );
}
