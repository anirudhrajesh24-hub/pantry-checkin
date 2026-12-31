import { toBytes, toText } from './base64.ts';

/** Many rounds make every guess slow, even for someone who copied the saved data. */
const ROUNDS = 310_000;

export interface Scrambled {
  salt: string;
  hash: string;
}

async function scrambleWith(
  secret: string,
  salt: Uint8Array<ArrayBuffer>,
): Promise<string> {
  const bytes = new TextEncoder().encode(secret);
  const key = await crypto.subtle.importKey('raw', bytes, 'PBKDF2', false, [
    'deriveBits',
  ]);
  const how = { name: 'PBKDF2', hash: 'SHA-256', salt, iterations: ROUNDS };
  return toText(new Uint8Array(await crypto.subtle.deriveBits(how, key, 256)));
}

/** What we save in place of a PIN. The PIN itself can't be read back out of it. */
export async function scramble(secret: string): Promise<Scrambled> {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  return { salt: toText(salt), hash: await scrambleWith(secret, salt) };
}

export async function matches(secret: string, saved: Scrambled): Promise<boolean> {
  return (await scrambleWith(secret, toBytes(saved.salt))) === saved.hash;
}
