import { expect, type Page, test } from '@playwright/test';
import { button, openPractice, todayCount } from './helpers.ts';

test.beforeEach(({ page }) => openPractice(page));

/** Types 4 digits and Enter with no pause at all, the way a USB scanner does. */
const scan = (page: Page, number: string) => page.keyboard.type(`${number}\n`);

test('scanning a card shows the family and does not check them in', async ({ page }) => {
  const before = await todayCount(page);
  await scan(page, '1001');

  await expect(button(page, 'Check in')).toBeEnabled();
  expect(await todayCount(page)).toBe(before);

  await button(page, 'Check in').click();
  await expect(page.getByRole('heading', { name: 'Checked in' })).toBeVisible();
  await expect.poll(() => todayCount(page)).toBe(before + 1);
});

test('scanning the next card too early does not check anyone in', async ({ page }) => {
  const before = await todayCount(page);
  await scan(page, '1001');
  await expect(button(page, 'Check in')).toBeEnabled();
  await scan(page, '1003');

  await expect(page.getByText('Number 1001')).toBeVisible();
  expect(await todayCount(page)).toBe(before);
});

test('a scan after "Checked in" starts the next family', async ({ page }) => {
  await scan(page, '1001');
  await button(page, 'Check in').click();
  await expect(page.getByRole('heading', { name: 'Checked in' })).toBeVisible();
  await scan(page, '1003');
  await expect(page.getByText('Number 1003')).toBeVisible();
});
