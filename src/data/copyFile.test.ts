import { expect, test } from 'vitest';
import { type CopyContents, NOT_IN_OLD_COPIES } from '../rules/copy.ts';
import { DEFAULT_SETTINGS } from '../rules/settings.ts';
import { makeFamily, makeVisit } from '../rules/testData.ts';
import { type CopyTrouble, openCopy, type OpenedCopy, writeCopy } from './copyFile.ts';

const copy: OpenedCopy = {
  savedAt: new Date(2027, 0, 5, 12, 0),
  which: 'real',
  contents: {
    settings: { ...DEFAULT_SETTINGS, pantryName: 'Test Pantry' },
    families: [makeFamily('0042', { name: 'Núñez' })],
    visits: [makeVisit('0042', '2027-01-05')],
    ...NOT_IN_OLD_COPIES,
  },
};

const problemWith = (text: string, password?: string) =>
  openCopy(new Blob([text]), password).then(
    () => null,
    (error: CopyTrouble) => error.problem,
  );

test('a copy opens as it was saved', async () => {
  expect(await openCopy(await writeCopy(copy))).toEqual(copy);
});

test('damaged and strange files are refused', async () => {
  const text = await (await writeCopy(copy)).text();
  expect(await problemWith(text)).toBeNull();
  expect(await problemWith(text.slice(0, -40))).toBe('damaged');
  expect(await problemWith(text.replace('Test Pantry', 'Fest Pantry'))).toBe('damaged');
  expect(await problemWith(text.replace('"version":2', '"version":3'))).toBe('tooNew');
  expect(await problemWith('Name,Adults')).toBe('notACopy');
  expect(await problemWith('{"name":"something else"}')).toBe('notACopy');
  expect(await problemWith('')).toBe('notACopy');
});

test('a copy with a password only opens with that password', async () => {
  const file = await writeCopy(copy, 'plum jam');
  const text = await file.text();
  expect(text).not.toContain('Test Pantry');
  expect(await openCopy(file, 'plum jam')).toEqual(copy);
  expect(await problemWith(text)).toBe('needsPassword');
  expect(await problemWith(text, 'plum')).toBe('wrongPassword');
  const changed = text.replace(/"locked":"(.{8})/, '"locked":"AAAAAAAA');
  expect(await problemWith(changed, 'plum jam')).toBe('damaged');
});

test('a copy from before the extra tools still opens', async () => {
  const { settings, families, visits } = copy.contents;
  const old = { ...copy, contents: { settings, families, visits } as CopyContents };
  const text = (await (await writeCopy(old)).text()).replace(
    '"version":2',
    '"version":1',
  );
  expect(await openCopy(new Blob([text]))).toEqual(copy);
});
