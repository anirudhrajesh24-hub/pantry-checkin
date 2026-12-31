import { newRecoveryCode, tidyRecoveryCode } from '../rules/pin.ts';
import type { PantryDatabase } from './database.ts';
import { matches, scramble, type Scrambled } from './secrets.ts';

/** Kept apart from the settings, so it can never end up in a backup file. */
const KEY = 'lock';

interface Lock {
  pin: Scrambled;
  recoveryCode: Scrambled;
}

export function lockActions(db: PantryDatabase) {
  const getLock = async () => (await db.saved.get(KEY))?.value as Lock | undefined;

  return {
    /** Sets a new PIN and gives back a new recovery code. It is never shown again. */
    setLock: async (pin: string): Promise<string> => {
      const recoveryCode = newRecoveryCode();
      const lock: Lock = {
        pin: await scramble(pin),
        recoveryCode: await scramble(tidyRecoveryCode(recoveryCode)),
      };
      await db.saved.put({ key: KEY, value: lock });
      return recoveryCode;
    },

    tryPin: async (pin: string): Promise<boolean> => {
      const lock = await getLock();
      return lock !== undefined && matches(pin, lock.pin);
    },

    tryRecoveryCode: async (code: string): Promise<boolean> => {
      const lock = await getLock();
      return lock !== undefined && matches(tidyRecoveryCode(code), lock.recoveryCode);
    },
  };
}
