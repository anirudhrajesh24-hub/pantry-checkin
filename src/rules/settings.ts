import type { VisitLimit } from './visitLimit.ts';

export interface Settings {
  pantryName: string;
  visitLimit: VisitLimit;
  /** Days of the week with food, where Sunday is 0. */
  openDays: number[];
  /** Written like "13:30", the way a browser's time box does. */
  opensAt: string;
  closesAt: string;
  /** Off unless a coordinator turns it on. */
  volunteersAdd: boolean;
}

/** Setup asks for as little as it can. Everything else starts like this. */
export const DEFAULT_SETTINGS: Settings = {
  pantryName: '',
  visitLimit: 'week',
  openDays: [],
  opensAt: '10:00',
  closesAt: '12:00',
  volunteersAdd: false,
};
