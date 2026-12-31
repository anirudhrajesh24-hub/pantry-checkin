import { useEffect, useRef, useState } from 'react';
import { pickLabels } from '../rules/chart.ts';
import './BarChart.css';

export interface LabeledBar {
  /** Under the bar, such as "5" or "Jan". */
  label: string;
  value: number;
}

const HEIGHT = 260;
const LABEL_ROOM = 34;

/** Round at the top, flat where it stands. */
function roundedBar(x: number, floor: number, width: number, height: number, r: number) {
  const top = Math.min(r, height);
  return `M${x} ${floor}v${top - height}q0 ${-top} ${top} ${-top}h${width - 2 * top}q${top} 0 ${top} ${top}v${height - top}z`;
}

interface Props {
  bars: LabeledBar[];
  /** What a screen reader says in place of the picture. */
  spoken: string;
  /** Narrower than this, in pixels, and the labels would run into each other. */
  narrowestLabel?: number;
}

export function BarChart({ bars, spoken, narrowestLabel = 38 }: Props) {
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

  const most = Math.max(...bars.map((bar) => bar.value), 1);
  const slot = width / bars.length;
  const barWidth = Math.min(slot * 0.66, 56);
  const round = Math.min(barWidth / 3, 8);
  const floor = HEIGHT - LABEL_ROOM;
  const labeled = pickLabels(
    bars.map((bar) => bar.value),
    Math.ceil(narrowestLabel / slot),
  );

  return (
    <div ref={box} className="chart">
      <svg viewBox={`0 0 ${width} ${HEIGHT}`} role="img" aria-label={spoken}>
        <line x1="0" x2={width} y1={floor} y2={floor} />
        {bars.map(({ label, value }, index) => {
          const middle = (index + 0.5) * slot;
          const height = (value / most) * (floor - LABEL_ROOM);
          return (
            // Bars never move or change places, so where they stand is who they are.
            <g key={index}>
              {value > 0 && (
                <path
                  d={roundedBar(middle - barWidth / 2, floor, barWidth, height, round)}
                />
              )}
              {labeled[index] && (
                <>
                  <text x={middle} y={floor - height - 8} className="chart-number">
                    {value}
                  </text>
                  <text x={middle} y={HEIGHT - 8}>
                    {label}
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
