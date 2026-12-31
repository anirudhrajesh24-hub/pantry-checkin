/** Simple line drawings. Always put a word next to one. */
const DRAWINGS = {
  check: 'M4 13l5 5L20 6',
  warning: 'M12 3L2 21h20zM12 10v5M12 18v.5',
  undo: 'M8 5L3 10l5 5M3 10h11a6 6 0 010 12h-3',
  home: 'M3 12l9-9 9 9M5.5 10v11h13V10M10 21v-6h4v6',
  add: 'M12 4v16M4 12h16',
  out: 'M4 12h16',
  back: 'M14 5l-7 7 7 7',
  search: 'M16 16l5 5M18 11a7 7 0 11-14 0 7 7 0 0114 0z',
  lock: 'M5 11h14v10H5zM8 11V7a4 4 0 018 0v4',
  print: 'M7 8V3h10v5M7 17H3V8h18v9h-4M7 13h10v8H7z',
  info: 'M12 11v6M12 7v.5M22 12a10 10 0 11-20 0 10 10 0 0120 0z',
  clock: 'M22 12a10 10 0 11-20 0 10 10 0 0120 0zM12 6v6l4 3',
  day: 'M4 5h16v16H4zM4 10h16M8 2v4M16 2v4',
  box: 'M3 8l9-5 9 5v9l-9 5-9-5zM3 8l9 5 9-5M12 13v9',
  camera: 'M3 7h4l2-3h6l2 3h4v13H3zM16 13a4 4 0 11-8 0 4 4 0 018 0z',
} as const;

export type IconName = keyof typeof DRAWINGS;

export function Icon({ name }: { name: IconName }) {
  return (
    <svg
      className="icon"
      viewBox="0 0 24 24"
      width="1.2em"
      height="1.2em"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={DRAWINGS[name]} />
    </svg>
  );
}
