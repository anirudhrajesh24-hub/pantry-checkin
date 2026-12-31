import { AxeBuilder } from '@axe-core/playwright';
import { expect, type Page, test } from '@playwright/test';
import {
  button,
  openCoordinator,
  openPractice,
  prompt,
  tapNumber,
  fromHome,
} from './helpers.ts';

/** WCAG AA rules, plus the stricter 7 to 1 contrast this site promises. */
async function check(page: Page, screen: string) {
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
    .options({ rules: { 'color-contrast-enhanced': { enabled: true } } })
    .analyze();
  const problems = results.violations.flatMap(({ id, nodes }) =>
    nodes.map((node) => `${screen}: ${id} at ${node.target.join(' ')}`),
  );
  expect.soft(problems).toEqual([]);
  // Nothing may stick out sideways, at any of the sizes we test.
  const tooWide = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
  );
  expect.soft(tooWide, `${screen} is too wide`).toBe(false);
}

test('welcome and setup', async ({ page }) => {
  await page.goto('/');
  await expect(button(page, 'Set up my pantry')).toBeVisible();
  await check(page, 'welcome');
  await button(page, 'Set up my pantry').click();
  await button(page, 'Next').click();
  await check(page, 'setup name');
  await page.getByLabel('Pantry name').fill('Test Pantry');
  await button(page, 'Next').click();
  await check(page, 'setup limit');
  await button(page, 'Next').click();
  await expect(page.getByRole('heading', { name: 'Choose a coordinator' })).toBeVisible();
  await check(page, 'setup PIN');
});

test('check-in screens', async ({ page }) => {
  await openPractice(page);
  await check(page, 'number pad');
  await tapNumber(page, '1001');
  await expect(button(page, 'Check in')).toBeVisible();
  await check(page, 'family found');
  await button(page, 'Check in').click();
  await expect(page.getByRole('heading', { name: 'Checked in' })).toBeVisible();
  await check(page, 'checked in');
  await tapNumber(page, '1002');
  await expect(button(page, 'Check in anyway')).toBeVisible();
  await check(page, 'already came');
  await button(page, 'Go back').click();
  await tapNumber(page, '9998');
  await expect(page.getByRole('alert')).toBeVisible();
  await check(page, 'no such number');
  await button(page, 'No card? Find by name or phone').click();
  await page.getByLabel('Last name or phone').fill('ma');
  await check(page, 'find a family');
  for (const topic of ['', '/checkin', '/add', '/reports', '/copies']) {
    await page.goto(`/#help${topic}`);
    await expect(prompt(page)).toBeHidden();
    await check(page, `help${topic}`);
  }
  await page.goto('/#home');
  await expect(page.getByRole('heading', { name: 'What do you need?' })).toBeVisible();
  await check(page, 'home');
  await page.goto('/#practice');
  await expect(page.getByRole('heading', { name: 'Three things to try' })).toBeVisible();
  await check(page, 'things to try');
});

test('coordinator screens', async ({ page }) => {
  await openPractice(page);
  await fromHome(page, 'Coordinator');
  await button(page, 'Forgot the PIN?').click();
  await check(page, 'forgot PIN');
  await page.goto('/#');
  await expect(prompt(page)).toBeVisible();
  await openCoordinator(page);

  const screens: [string, string][] = [
    ['families', 'Families'],
    ['families/new', 'Add a family'],
    ['families/1003', 'Hernán Robledo'],
    ['cards', 'cards'],
    ['reports', 'Reports'],
    ['settings', 'Settings'],
    ['copies', 'Saved copies'],
    ['bringin', 'Bring in your family list'],
  ];
  for (const [address, heading] of screens) {
    // Like pressing a link. Opening the same address again reloads in Safari, which locks.
    await page.evaluate((hash) => (location.hash = hash), address);
    await expect(page.getByRole('heading', { name: heading }).first()).toBeVisible();
    if (address === 'reports') await page.getByText('as a table').click();
    for (const part of await page.locator('.setting summary').all()) await part.click();
    await check(page, address);
  }
  await page.locator('input[type=file]').setInputFiles('tests/files/family-list.csv');
  await expect(page.getByRole('heading', { name: 'Is this right?' })).toBeVisible();
  await check(page, 'match columns');
  await button(page, 'Next').click();
  await expect(page.getByRole('heading', { name: 'are ready' })).toBeVisible();
  await check(page, 'preview');
});
