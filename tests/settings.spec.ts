import { expect, test } from '@playwright/test';
import { button, openCoordinator, openPractice, tapNumber } from './helpers.ts';

test.beforeEach(async ({ page }) => {
  await openPractice(page);
  await openCoordinator(page);
  await page.getByRole('link', { name: 'Settings' }).click();
});

test('change the name and the visit limit', async ({ page }) => {
  await page.getByText('Pantry name', { exact: true }).click();
  await page.getByLabel('New pantry name').fill('Renamed Pantry');
  await button(page, 'Save').click();
  await expect(page.getByText('Saved', { exact: true })).toBeVisible();

  await page.getByText('How often a family can come').click();
  await page.getByLabel('No limit').check();
  await button(page, 'Back to check-in').click();
  await expect(page.getByRole('banner')).toContainText('Renamed Pantry');
  await tapNumber(page, '1002');
  await expect(button(page, 'Check in')).toBeVisible();
  await expect(page.getByRole('alert')).toBeHidden();
});

test('let volunteers add families', async ({ page }) => {
  await page.getByText('Volunteers can add families').click();
  await page.getByLabel('Let volunteers add families').check();
  await button(page, 'Back to check-in').click();
  await button(page, 'No card? Find by name or phone').click();
  await button(page, 'Add a new family').click();
  await page.getByLabel('Name', { exact: true }).fill('Test Newcomer');
  await button(page, 'One more: Adults').click();
  await expect(page.getByRole('link', { name: 'Reports' })).toBeHidden();
  await button(page, 'Save this family').click();
  await button(page, 'Check them in now').click();
  await expect(page.getByRole('heading', { name: 'Test Newcomer' })).toBeVisible();
});
