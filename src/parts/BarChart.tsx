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
  const barWidth = Math.min(slot - 2, 56);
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
