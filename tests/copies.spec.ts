import { readFile } from 'node:fs/promises';
import { expect, type Page, test } from '@playwright/test';
import {
  button,
  openCoordinator,
  openPractice,
  setUpPantry,
  typePin,
  fromHome,
} from './helpers.ts';

async function saveCopy(page: Page) {
  const download = page.waitForEvent('download');
  await button(page, 'Save a copy').click();
  const file = await download;
  return { name: file.suggestedFilename(), path: await file.path() };
}

const choose = (page: Page, file: Parameters<Page['setInputFiles']>[1]) =>
  page.locator('input[type=file]').setInputFiles(file);

async function openCopies(page: Page) {
  await openPractice(page);
  await openCoordinator(page);
  await page.goto('/#copies');
}

test('save a copy, then bring it back', async ({ page }) => {
  await openCopies(page);
  const copy = await saveCopy(page);
  expect(copy.name).toBe('practice-pantry-copy-2027-01-07.json');
  await expect(page.getByText('Last copy saved on Thursday, January 7')).toBeVisible();
  await page.goto('/#settings');
  const line = page.locator('summary', { hasText: 'Saved copies' });
  await expect(line).toContainText('Thursday, January 7');

  await page.goto('/#families/1001');
  await page.getByLabel('Name', { exact: true }).fill('Changed Afterward');
  await button(page, 'Save changes').click();
  await expect(page.getByText('Changes saved')).toBeVisible();

  await page.goto('/#copies');
  await choose(page, copy.path);
  await expect(page.getByText('300 families', { exact: true })).toBeVisible();
  await expect(page.getByRole('alert')).toContainText('This replaces everything');
  const before = page.waitForEvent('download');
  await button(page, 'Replace what is here with this copy').click();
  expect((await before).suggestedFilename()).toContain('before-replacing');
  await expect(page.getByText('The copy is back')).toBeVisible();

  await page.goto('/#families/1001');
  await expect(page.getByLabel('Name', { exact: true })).not.toHaveValue(
    'Changed Afterward',
  );
});

test('a locked copy needs its password', async ({ page }) => {
  await openCopies(page);
  await page.getByLabel('Lock the copy with a password').check();
  await page.getByLabel('Password for this copy').fill('short');
  await button(page, 'Save a copy').click();
  await expect(page.getByRole('alert')).toContainText('at least 8');
  await page.getByLabel('Password for this copy').fill('plum jam 7');
  const copy = await saveCopy(page);
  expect(await readFile(copy.path, 'utf8')).not.toContain('Ferncliff');

  await choose(page, copy.path);
  await page.getByLabel(/^Password for (?!this)/).fill('wrong one');
  await button(page, 'Open the copy').click();
  await expect(page.getByRole('alert')).toContainText('does not open this copy');
  await page.getByLabel(/^Password for (?!this)/).fill('plum jam 7');
  await button(page, 'Open the copy').click();
  await expect(page.getByText('300 families', { exact: true })).toBeVisible();
});

test('damaged files change nothing', async ({ page }) => {
  await openCopies(page);
  const copy = await saveCopy(page);
  const text = await readFile(copy.path, 'utf8');
  const mimeType = 'application/json';
  const damaged = Buffer.from(text.slice(0, text.length / 2));
  await choose(page, { name: 'half.json', mimeType, buffer: damaged });
  await expect(page.getByRole('alert')).toContainText('This copy is damaged');
  await choose(page, { name: 'other.json', mimeType, buffer: Buffer.from('{"a":1}') });
  await expect(page.getByRole('alert')).toContainText('not a saved copy');
});

test('practice copies are refused in a real pantry', async ({ page }) => {
  await openCopies(page);
  const copy = await saveCopy(page);
  await page.goto('/#practice');
  await button(page, 'Leave practice').click();
  await expect(button(page, 'Set up my pantry')).toBeVisible();

  await setUpPantry(page);
  await fromHome(page, 'Coordinator');
  await typePin(page, 'Coordinator PIN', '4821', 'Open');
  await page.goto('/#copies');
  await choose(page, copy.path);
  await expect(page.getByRole('alert')).toContainText('only work in the practice pantry');
});

test('a coordinator is reminded after a week, and volunteers never are', async ({
  page,
}) => {
  await page.clock.install({ time: new Date('2027-01-07T11:00:00-05:00') });
  await setUpPantry(page);
  const openWithPin = async () => {
    await fromHome(page, 'Coordinator');
    await typePin(page, 'Coordinator PIN', '4821', 'Open');
    await expect(page.getByRole('heading', { name: 'Families' })).toBeVisible();
  };
  const reminder = page.getByText('since you saved a copy');

  await openWithPin();
  await button(page, 'Add a family').click();
  await page.getByLabel('Name', { exact: true }).fill('Test Family');
  await button(page, 'One more: Adults').click();
  await button(page, 'Save this family').click();
  await expect(button(page, 'Check them in now')).toBeVisible();
  await expect(reminder).toBeHidden();

  await page.clock.setSystemTime(new Date('2027-01-14T11:00:00-05:00'));
  await page.goto('/');
  await page.reload();
  await expect(button(page, 'Home')).toBeVisible();
  await expect(reminder).toBeHidden();
  await openWithPin();
  await expect(reminder).toBeVisible();
  await button(page, 'Save a copy now').click();
  await saveCopy(page);
  await expect(reminder).toBeHidden();
});
