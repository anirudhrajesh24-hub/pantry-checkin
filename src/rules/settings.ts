import type { VisitLimit } from './visitLimit.ts';

/** More than most pantries need, so each is off until a coordinator turns it on. */
export const EXTRA_TOOLS = ['hours', 'day', 'flyer', 'stock', 'camera'] as const;
export type ExtraTool = (typeof EXTRA_TOOLS)[number];

export interface Settings {
  pantryName: string;
  visitLimit: VisitLimit;
  /** Days of the week with food, where Sunday is 0. */
  openDays: number[];
  /** Written like "13:30", the way a browser's time box does. */
  opensAt: string;
  closesAt: string;
  /** The choices for a family's preferred language. */
  languages: string[];
  /** Off unless a coordinator turns it on. */
  volunteersAdd: boolean;
  extraTools: ExtraTool[];
  /** Where the pantry is, for the flyer. Asked for only there. */
  place: string;
}

/** Setup asks for as little as it can. Everything else starts like this. */
export const DEFAULT_SETTINGS: Settings = {
  pantryName: '',
  visitLimit: 'week',
  openDays: [],
  opensAt: '10:00',
  closesAt: '12:00',
  languages: [
    'English',
    'Spanish',
    'Haitian Creole',
    'Vietnamese',
    'Ukrainian',
    'Chinese',
    'Arabic',
  ],
  volunteersAdd: false,
  extraTools: [],
  place: '',
};
