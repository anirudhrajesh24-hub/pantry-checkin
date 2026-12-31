import { toBytes, toText } from './base64.ts';

/** Many rounds make every guess slow, even for someone who copied the saved data. */
const ROUNDS = 310_000;

export interface Scrambled {
  salt: string;
  hash: string;
}

async function stretch(secret: string, salt: Uint8Array<ArrayBuffer>, bits: number) {
  const bytes = new TextEncoder().encode(secret);
  const key = await crypto.subtle.importKey('raw', bytes, 'PBKDF2', false, [
    'deriveBits',
  ]);
  const how = { name: 'PBKDF2', hash: 'SHA-256', salt, iterations: ROUNDS };
  return new Uint8Array(await crypto.subtle.deriveBits(how, key, bits));
}

const scrambleWith = async (secret: string, salt: Uint8Array<ArrayBuffer>) =>
  toText(await stretch(secret, salt, 256));

/** What we save in place of a PIN. The PIN itself can't be read back out of it. */
export async function scramble(secret: string): Promise<Scrambled> {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  return { salt: toText(salt), hash: await scrambleWith(secret, salt) };
}

export async function matches(secret: string, saved: Scrambled): Promise<boolean> {
  return (await scrambleWith(secret, toBytes(saved.salt))) === saved.hash;
}

/** A key for locking a file, and a separate piece that shows if a password is right. */
export async function keyAndCheck(password: string, salt: Uint8Array<ArrayBuffer>) {
  const bytes = await stretch(password, salt, 512);
  const key = await crypto.subtle.importKey('raw', bytes.slice(0, 32), 'AES-GCM', false, [
    'encrypt',
    'decrypt',
  ]);
  return { key, check: toText(bytes.slice(32)) };
}
