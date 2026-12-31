/** Turns raw bytes into plain text that can be saved anywhere, and back again. */
export function toText(bytes: Uint8Array): string {
  let binary = '';
  // In pieces, because a whole backup at once is more than a browser accepts.
  for (let at = 0; at < bytes.length; at += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(at, at + 0x8000));
  }
  return btoa(binary);
}

export function toBytes(text: string): Uint8Array<ArrayBuffer> {
  return Uint8Array.from(atob(text), (letter) => letter.charCodeAt(0));
}
