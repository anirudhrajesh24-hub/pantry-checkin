import { type CopyContents, isCopyContents } from '../rules/copy.ts';
import type { WhichPantry } from './database.ts';
import { toText } from './base64.ts';

/** Tells our files apart from any other JSON file. */
const APP = 'pantry-checkin copy';
/** Raise this when the shape of a copy changes in a way older versions can't read. */
const VERSION = 1;

/** The outside of the file, readable even when what is inside is locked. */
interface Envelope {
  app: typeof APP;
  version: number;
  savedAt: string;
  which: WhichPantry;
  /** The contents as text, with a fingerprint to notice any damage. */
  contents: string;
  fingerprint: string;
}

/** Why a copy can't be used. The screen turns this into words. */
export type CopyProblem = 'notACopy' | 'damaged' | 'tooNew';

export class CopyTrouble extends Error {
  readonly problem: CopyProblem;
  constructor(problem: CopyProblem) {
    super(problem);
    this.problem = problem;
  }
}

export interface OpenedCopy {
  savedAt: Date;
  which: WhichPantry;
  contents: CopyContents;
}

async function fingerprintOf(text: string): Promise<string> {
  const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return toText(new Uint8Array(hash));
}

export async function writeCopy(copy: OpenedCopy): Promise<Blob> {
  const contents = JSON.stringify(copy.contents);
  const envelope: Envelope = {
    app: APP,
    version: VERSION,
    savedAt: copy.savedAt.toISOString(),
    which: copy.which,
    contents,
    fingerprint: await fingerprintOf(contents),
  };
  return new Blob([JSON.stringify(envelope)], { type: 'application/json' });
}

function parse(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return undefined;
  }
}

function toEnvelope(text: string): Envelope {
  const file = parse(text) as Partial<Envelope> | null | undefined;
  // A file that was cut short is no longer proper JSON, but still starts like ours.
  if (!file) throw new CopyTrouble(text.includes(APP) ? 'damaged' : 'notACopy');
  if (file.app !== APP) throw new CopyTrouble('notACopy');
  if (Number(file.version) > VERSION) throw new CopyTrouble('tooNew');
  return file as Envelope;
}

/** Opens a copy and checks all of it. Nothing in the pantry changes here. */
export async function openCopy(file: Blob): Promise<OpenedCopy> {
  const envelope = toEnvelope(await file.text());
  const text = String(envelope.contents);
  if ((await fingerprintOf(text)) !== envelope.fingerprint) {
    throw new CopyTrouble('damaged');
  }
  const contents = parse(text);
  if (!isCopyContents(contents)) throw new CopyTrouble('damaged');
  return { savedAt: new Date(envelope.savedAt), which: envelope.which, contents };
}
