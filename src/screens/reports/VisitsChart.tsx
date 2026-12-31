import { useEffect, useRef, useState } from 'react';
import { barsFor, pickLabels } from '../../rules/chart.ts';
import { atNoon } from '../../rules/dates.ts';
import type { DayCount } from '../../rules/report.ts';
import { useWords } from '../../words/index.ts';
import { formatDay, formatMonth } from '../../words/format.ts';
import './VisitsChart.css';

const HEIGHT = 260;
const LABEL_ROOM = 34;
/** Narrower than this and the numbers would run into each other. */
const NARROWEST_LABEL = 38;

export function VisitsChart({ days }: { days: DayCount[] }) {
  const words = useWords();
  const { each, bars } = barsFor(days);
  const box = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(900);

  // Drawn at the size it is shown, so the numbers stay as large as the other text.
  useEffect(() => {
    const watcher = new ResizeObserver(([entry]) => {
      if (entry && entry.contentRect.width > 0) setWidth(entry.contentRect.width);
    });
    watcher.observe(box.current!);
    return () => watcher.disconnect();
  }, []);

  const most = Math.max(...bars.map((bar) => bar.visits), 1);
  const slot = width / bars.length;
  const barWidth = Math.min(slot - 2, 56);
  const floor = HEIGHT - LABEL_ROOM;
  const tall = (visits: number) => (visits / most) * (floor - LABEL_ROOM);
  const label = (date: string) =>
    each === 'day'
      ? String(Number(date.slice(8)))
      : atNoon(date).toLocaleDateString(words.locale, { month: 'short' });

  const labeled = pickLabels(bars, Math.ceil(NARROWEST_LABEL / slot));

  return (
    <div ref={box} className="chart">
      <svg
        viewBox={`0 0 ${width} ${HEIGHT}`}
        role="img"
        aria-label={words.reports.chartLabel}
      >
        <line x1="0" x2={width} y1={floor} y2={floor} />
        {bars.map((bar, index) => {
          const middle = (index + 0.5) * slot;
          const height = tall(bar.visits);
          return (
            <g key={bar.date}>
              {bar.visits > 0 && (
                <rect
                  x={middle - barWidth / 2}
                  y={floor - height}
                  width={barWidth}
                  height={height}
                />
              )}
              {labeled[index] && (
                <>
                  <text x={middle} y={floor - height - 8} className="chart-number">
                    {bar.visits}
                  </text>
                  <text x={middle} y={HEIGHT - 8}>
                    {label(bar.date)}
                  </text>
                </>
              )}
            </g>
          );
        })}
      </svg>
    </div>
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
