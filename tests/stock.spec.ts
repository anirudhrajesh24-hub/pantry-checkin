import { expect, type Page, test } from '@playwright/test';
import { checkScreen } from './checkScreen.ts';
import { button, openCoordinator, openPractice, turnOn } from './helpers.ts';

const row = (page: Page, item: string) =>
  page.getByRole('button', { name: new RegExp(`^${item}`) });

test.beforeEach(async ({ page }) => {
  await openPractice(page);
  await turnOn(page, 'Inventory');
  await openCoordinator(page);
  await page.getByRole('link', { name: 'Extras' }).click();
  await page.getByRole('link', { name: 'Inventory' }).click();
  await button(page, 'Add an item').click();
  await button(page, 'Save this item').click();
  await expect(page.getByRole('alert')).toContainText('Type what it is.');
  await checkScreen(page, 'add an item');
  await page.getByLabel('What is it?').fill('Canned corn');
  await page.getByLabel('How many do you have now?').fill('24');
  await page.getByLabel('Tell me when there are fewer than').fill('10');
  await button(page, 'Save this item').click();
  await expect(row(page, 'Canned corn')).toContainText('24 left');
});

test('take items out, get a low notice, and undo', async ({ page }) => {
  await expect(page.getByRole('alert')).toBeHidden();
  await row(page, 'Canned corn').click();
  await button(page, 'Went out').click();
  await expect(page.getByRole('alert')).toContainText('Type a whole number');
  await page.getByLabel('How many?').fill('30');
  await button(page, 'Went out').click();
  await expect(page.getByRole('alert')).toContainText('There are only 24 left.');
  await page.getByLabel('How many?').fill('20');
  await button(page, 'Went out').click();
  await expect(page.getByText('4 left', { exact: true })).toBeVisible();
  await checkScreen(page, 'one item');

  await button(page, 'Back to the list').click();
  await expect(page.getByRole('alert')).toContainText('Running low: Canned corn');
  await checkScreen(page, 'inventory');
  await page.getByRole('link', { name: 'Extras' }).click();
  await expect(page.getByRole('alert')).toContainText('Running low: Canned corn');
  await page.getByRole('link', { name: 'Inventory' }).click();

  await row(page, 'Canned corn').click();
  await page.getByLabel('How many?').fill('5');
  await button(page, 'Came in').click();
  await expect(page.getByText('9 left', { exact: true })).toBeVisible();
  await button(page, 'Undo').click();
  await expect(page.getByText('4 left', { exact: true })).toBeVisible();
});

test('change an item, and stop counting it', async ({ page }) => {
  await row(page, 'Canned corn').click();
  await button(page, 'Change this item').click();
  await page.getByLabel('What is it?').fill('Sweet corn');
  await button(page, 'Save changes').click();
  await expect(page.getByRole('heading', { name: 'Sweet corn' })).toBeVisible();
  await button(page, 'Stop counting this item').click();
  await checkScreen(page, 'stop counting');
  await button(page, 'Yes, take it off').click();
  await expect(page.getByText('Nothing is counted yet.')).toBeVisible();
});
