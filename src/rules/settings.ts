import type { VisitLimit } from './visitLimit.ts';

export interface Settings {
  pantryName: string;
  visitLimit: VisitLimit;
}

/** Setup asks for as little as it can. Everything else starts like this. */
export const DEFAULT_SETTINGS: Settings = {
  pantryName: '',
  visitLimit: 'week',
};
