import { DEFAULT_SETTINGS, type Settings } from '../rules/settings.ts';
import type { PantryDatabase } from './database.ts';

const KEY = 'settings';
export const SET_UP_AT = 'setUpAt';

export function settingsActions(db: PantryDatabase) {
  return {
    /** Null until the pantry has been set up. */
    getSettings: async (): Promise<Settings | null> => {
      const saved = await db.saved.get(KEY);
      // Settings added in a later version of the site get their default here.
      return saved ? { ...DEFAULT_SETTINGS, ...(saved.value as Settings) } : null;
    },

    saveSettings: async (settings: Settings) => {
      if (!(await db.saved.get(KEY))) {
        await db.saved.put({ key: SET_UP_AT, value: new Date().toISOString() });
      }
      await db.saved.put({ key: KEY, value: settings });
    },
  };
}
