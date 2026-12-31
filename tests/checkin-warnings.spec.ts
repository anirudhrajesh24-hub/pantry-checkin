import { expect, test } from '@playwright/test';
import { button, openPractice, prompt, todayCount } from './helpers.ts';

test.beforeEach(({ page }) => openPractice(page));

test('a family that already came gets a warning, and going back saves nothing', async ({
  page,
}) => {
  const before = await todayCount(page);
  await page.keyboard.type('1002');
  await expect(page.getByRole('alert')).toContainText('Already came');
  await expect(button(page, 'Go back')).toBeFocused();
  await button(page, 'Go back').click();
  await expect(prompt(page)).toBeVisible();
  expect(await todayCount(page)).toBe(before);
});

test('a volunteer can check them in anyway', async ({ page }) => {
  await page.keyboard.type('1002');
  // Nobody should have to scroll to find it.
  await expect(button(page, 'Check in anyway')).toBeInViewport({ ratio: 1 });
  await button(page, 'Check in anyway').click();
  await expect(page.getByRole('heading', { name: 'Checked in' })).toBeVisible();
  await expect(page.getByText('Last: 1002, checked in at 11:00')).toBeVisible();
});

test('find a family with no card by name, then by phone', async ({ page }) => {
  await page.keyboard.type('1001');
  await expect(page.getByText('Number 1001')).toBeVisible();
  const name = await page.getByRole('heading', { level: 1 }).innerText();
  await button(page, 'Not this family').click();

  const box = page.getByLabel('Type their last name or phone number');
  await button(page, 'No card? Find by name or phone').click();
  await box.fill(name.toUpperCase());
  await page.getByRole('listitem').first().getByRole('button').click();
  await expect(page.getByRole('heading', { name, exact: true })).toBeVisible();
  await button(page, 'Not this family').click();

  await button(page, 'No card? Find by name or phone').click();
  await box.fill('(610) 555 0103');
  const match = page.getByRole('listitem');
  await expect(match).toHaveCount(1);
  await expect(match).toContainText('phone ends in 0103');
  // The whole number is never on screen, because people in line can see it.
  await expect(page.getByRole('list')).not.toContainText('555');
});
