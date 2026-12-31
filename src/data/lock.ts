import { newRecoveryCode, tidyRecoveryCode, waitAfter } from '../rules/pin.ts';
import type { PantryDatabase } from './database.ts';
import { matches, scramble, type Scrambled } from './secrets.ts';

/** Kept apart from the settings, so it can never end up in a backup file. */
const KEY = 'lock';
const TRIES = 'tries';

interface Lock {
  pin: Scrambled;
  recoveryCode: Scrambled;
}

interface Tries {
  wrong: number;
  /** In milliseconds. No try counts before this moment. */
  waitUntil: number;
}

const NO_TRIES: Tries = { wrong: 0, waitUntil: 0 };

export type Attempt = { opened: true } | { opened: false; waitUntil: Date | null };

export function lockActions(db: PantryDatabase) {
  const getLock = async () => (await db.saved.get(KEY))?.value as Lock | undefined;

  /** Counts wrong tries in saved data, so reloading the page does not reset them. */
  const attempt = async (
    what: keyof Lock,
    secret: string,
    now: Date,
  ): Promise<Attempt> => {
    const lock = await getLock();
    if (!lock) return { opened: false, waitUntil: null };
    const tries = ((await db.saved.get(TRIES))?.value as Tries) ?? NO_TRIES;
    if (now.getTime() < tries.waitUntil) {
      return { opened: false, waitUntil: new Date(tries.waitUntil) };
    }
    if (await matches(secret, lock[what])) {
      await db.saved.delete(TRIES);
      return { opened: true };
    }
    const wrong = tries.wrong + 1;
    const wait = waitAfter(wrong);
    const waitUntil = now.getTime() + wait;
    await db.saved.put({ key: TRIES, value: { wrong, waitUntil } satisfies Tries });
    return { opened: false, waitUntil: wait > 0 ? new Date(waitUntil) : null };
  };

  return {
    /** Sets a new PIN and gives back a new recovery code. It is never shown again. */
    setLock: async (pin: string): Promise<string> => {
      const recoveryCode = newRecoveryCode();
      const lock: Lock = {
        pin: await scramble(pin),
        recoveryCode: await scramble(tidyRecoveryCode(recoveryCode)),
      };
      await db.saved.put({ key: KEY, value: lock });
      await db.saved.delete(TRIES);
      return recoveryCode;
    },

    tryPin: (pin: string, now: Date) => attempt('pin', pin, now),

    tryRecoveryCode: (code: string, now: Date) =>
      attempt('recoveryCode', tidyRecoveryCode(code), now),
  };
}
