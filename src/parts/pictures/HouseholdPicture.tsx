import type { Household } from '../../rules/types.ts';
import './HouseholdPicture.css';

/** More figures than this would not fit across the card. The words give the full count. */
const MOST_SHOWN = 9;

const COLORS = ['#1d5f73', '#a3400b', '#5a1d4e', '#2f7a3a', '#2456a6'];

/** Each body is one color of paper. Seniors carry a cane, children are smaller. */
const SHAPES = {
  adults: 'M29 0a13 13 0 1 1-1 0zM12 32 46 31 50 72 41 73 39 100 19 100 17 73 8 73z',
  seniors:
    'M25 4a13 13 0 1 1-1 0zM9 36 41 35 45 64 57 62 57 100 53 100 53 67 45 69 37 73 36 100 15 100 14 74 5 74z',
  children: 'M29 38a11 11 0 1 1-1 0zM15 64 43 63 47 84 38 85 37 100 21 100 20 85 11 85z',
};

/** One figure for each person, to compare with who is at the table. */
export function HouseholdPicture({ household }: { household: Household }) {
  const people = (['adults', 'seniors', 'children'] as const).flatMap((group) =>
    Array.from({ length: household[group] }, (_, index) => ({ group, index })),
  );
  return (
    <div className="household" aria-hidden="true">
      {people.slice(0, MOST_SHOWN).map(({ group, index }, place) => (
        <svg key={`${group}-${index}`} viewBox="0 0 58 100">
          <path fill={COLORS[place % COLORS.length]} d={SHAPES[group]} />
        </svg>
      ))}
    </div>
  );
}
