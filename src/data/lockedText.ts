import { toBytes, toText } from './base64.ts';
import { keyAndCheck } from './secrets.ts';

/** Text that only opens with its password. */
export interface LockedText {
  salt: string;
  /** A fresh random start for every file, which AES-GCM needs to be safe. */
  start: string;
  /** Lets us say "wrong password" rather than "damaged file". */
  check: string;
  locked: string;
}

export async function lockText(text: string, password: string): Promise<LockedText> {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const { key, check } = await keyAndCheck(password, salt);
  const bytes = new TextEncoder().encode(text);
  const locked = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, bytes);
  return {
    salt: toText(salt),
    start: toText(iv),
    check,
    locked: toText(new Uint8Array(locked)),
  };
}

/** Null when the password is wrong. Throws when the file has been changed. */
export async function unlockText(
  { salt, start, check, locked }: LockedText,
  password: string,
): Promise<string | null> {
  const opened = await keyAndCheck(password, toBytes(salt));
  if (opened.check !== check) return null;
  const how = { name: 'AES-GCM', iv: toBytes(start) };
  const bytes = await crypto.subtle.decrypt(how, opened.key, toBytes(locked));
  return new TextDecoder().decode(bytes);
}
