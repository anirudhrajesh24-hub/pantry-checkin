import type { ReactNode, SVGProps } from 'react';
import './Food.css';

/**
 * Food from a pantry shelf, like shapes cut out of colored paper. Each one stands on the
 * bottom edge of its drawing, so they line up in a row.
 */
const DRAWINGS = {
  can: {
    width: 84,
    drawing: (
      <>
        <path fill="#8f9c98" d="M6 14 78 12 79 118 5 120z" />
        <path fill="#c9d2ce" d="M3 6 81 4 80 15 4 17zM4 110 80 108 81 119 3 120z" />
        <path fill="#c8331f" d="M6 27 78 25 79 100 5 102z" />
        <path fill="#fff4dc" d="M20 45 63 42 66 82 18 85z" />
        <path
          fill="#c8331f"
          d="M42 53c13-5 19 3 17 12-2 10-9 14-17 13-9 1-15-5-15-13 0-9 6-15 15-12z"
        />
        <path fill="#2f7a3a" d="M42 56 31 51l9-1 2-7 4 7 9-1z" />
      </>
    ),
  },
  milk: {
    width: 78,
    drawing: (
      <>
        <path fill="#f7fbff" d="M8 46 70 44 71 119 7 120z" />
        <path fill="#dbe7f3" d="M8 46 20 18 60 17 70 44z" />
        <path fill="#2456a6" d="M18 6 61 4 61 18 19 20z" />
        <path fill="#2456a6" d="M8 78 30 70 50 80 71 71 71 119 7 120z" />
        <path fill="#f7fbff" d="M39 86c7 9 10 13 10 18a10 9 0 0 1-20 0c0-5 4-9 10-18z" />
      </>
    ),
  },
  carrot: {
    width: 62,
    drawing: (
      <>
        <path
          fill="#2f7a3a"
          d="M30 38C12 28 6 14 9 3c8 5 13 12 15 19C23 13 26 5 33 0c5 8 5 15 3 22 4-7 10-11 18-13 0 13-8 23-20 29z"
        />
        <path
          fill="#ea7317"
          d="M12 41c10-10 29-10 39 0 5 25-9 60-19 79C20 101 7 66 12 41z"
        />
        <path
          fill="#b9540a"
          d="M12 53 31 56 12 58zM50 68 35 71 48 74zM17 82 31 84 19 87z"
        />
      </>
    ),
  },
  apple: {
    width: 86,
    drawing: (
      <>
        <path fill="#5b3a1e" d="M41 50 38 29 45 28 47 50z" />
        <path fill="#4a9a3f" d="M46 41C48 27 60 21 74 24 71 37 60 44 46 41z" />
        <path
          fill="#d43a2a"
          d="M43 52c12-10 32-6 38 11 6 20-7 57-24 57-6 0-9-3-14-3s-8 3-14 3C12 120-1 83 5 63c6-18 26-21 38-11z"
        />
        <path fill="#f08a78" d="M15 68c2-7 7-10 13-11-6 7-8 14-8 24-5-2-6-8-5-13z" />
      </>
    ),
  },
  bread: {
    width: 128,
    drawing: (
      <>
        <path
          fill="#b8712a"
          d="M12 118C10 98 11 84 13 74 0 66 2 46 20 43c26-6 62-6 88 0 18 4 20 23 7 31 2 14 2 28 1 45z"
        />
        <path
          fill="#e3a857"
          d="M21 111C20 97 20 84 21 71 9 65 12 53 24 51c24-5 56-5 80 0 12 3 14 14 3 20 1 13 1 26 0 40z"
        />
        <path
          fill="#fbe3b0"
          d="M40 62 48 58 43 92 36 95zM62 60 70 58 66 93 59 96zM84 61 92 59 88 92 81 95z"
        />
      </>
    ),
  },
  jar: {
    width: 76,
    drawing: (
      <>
        <path fill="#5a1d4e" d="M10 42 67 41C74 48 74 58 73 119L4 120C2 60 3 49 10 42z" />
        <path fill="#e7b92f" d="M9 24 68 22 69 40 8 42z" />
        <path fill="#fff4dc" d="M12 63 65 61 66 101 11 103z" />
        <path
          fill="#5a1d4e"
          d="M31 76a8 8 0 1 1 9 7 8 8 0 1 1-9 6 8 8 0 0 1 0-13zM45 74a7 7 0 1 1 1 14 7 7 0 0 1-1-14z"
        />
      </>
    ),
  },
  pasta: {
    width: 70,
    drawing: (
      <>
        <path fill="#1d5f73" d="M5 20 65 18 66 119 4 120z" />
        <path fill="#144655" d="M5 20 15 9 57 8 65 18z" />
        <path fill="#f2c14b" d="M14 58 56 56 57 106 13 108z" />
        <path
          fill="#c48a1c"
          d="M21 58 24 58 23 107 20 107zM30 57 33 57 33 107 29 107zM39 57 42 57 42 106 38 106zM48 57 51 56 52 106 48 106z"
        />
        <path fill="#fff4dc" d="M14 31 56 29 56 44 14 46z" />
      </>
    ),
  },
} satisfies Record<string, { width: number; drawing: ReactNode }>;

export type FoodName = keyof typeof DRAWINGS;

interface Props extends SVGProps<SVGSVGElement> {
  name: FoodName;
}

export function Food({ name, ...rest }: Props) {
  const { width, drawing } = DRAWINGS[name];
  return (
    <svg viewBox={`0 0 ${width} 120`} aria-hidden="true" {...rest}>
      {drawing}
    </svg>
  );
}

/** Only for looks, so a screen reader skips it. */
export function FoodRow({ foods }: { foods: readonly FoodName[] }) {
  return (
    <div className="food" aria-hidden="true">
      {foods.map((name) => (
        <Food key={name} name={name} />
      ))}
    </div>
  );
}
