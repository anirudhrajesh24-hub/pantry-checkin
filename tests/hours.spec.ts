import { expect, test } from '@playwright/test';
import readExcel from 'read-excel-file/node';
import { checkScreen } from './checkScreen.ts';
import { button, fromHome, openCoordinator, openPractice, turnOn } from './helpers.ts';

test('volunteers sign in and out once the tool is on', async ({ page }) => {
  await openPractice(page);
  await button(page, 'Home').click();
  await expect(page.getByRole('link', { name: 'Volunteer hours' })).toBeHidden();
  await page.getByRole('link', { name: 'Check families in' }).click();
  await turnOn(page, 'Volunteer hours');
  await fromHome(page, 'Volunteer hours');

  await button(page, 'Sign in').click();
  await expect(page.getByRole('alert')).toContainText('Type your name');
  await page.getByLabel('Your name').fill('Rosa Vega');
  await page.keyboard.press('Enter');
  await expect(page.getByText('Rosa Vega is signed in')).toBeVisible();
  await checkScreen(page, 'sign in');

  await page.clock.setFixedTime(new Date('2027-01-07T13:05:00-05:00'));
  await button(page, 'Sign out Rosa Vega').click();
  await expect(page.getByText('Rosa Vega helped for 2 hours 5 minutes.')).toBeVisible();
  await button(page, 'Undo').click();
  await expect(button(page, 'Sign out Rosa Vega')).toBeVisible();
});

test('a coordinator sees total hours and fixes a forgotten sign-out', async ({
  page,
}) => {
  await openPractice(page);
  await turnOn(page, 'Volunteer hours');
  await fromHome(page, 'Volunteer hours');
  await page.getByLabel('Your name').fill('Rosa Vega');
  await button(page, 'Sign in').click();
  await expect(page.getByText('Rosa Vega is signed in')).toBeVisible();

  await page.clock.setFixedTime(new Date('2027-01-08T09:00:00-05:00'));
  await page.reload();
  await expect(page.getByText('Nobody is signed in.')).toBeVisible();
  await button(page, 'Home').click();
  await page.getByRole('link', { name: 'Check families in' }).click();
  await openCoordinator(page);
  await page.getByRole('link', { name: 'Extras' }).click();
  await page.getByRole('link', { name: 'Volunteer hours' }).click();

  const leftAt = page.getByLabel('When did Rosa Vega leave on Thursday, January 7?');
  await leftAt.fill('10:00');
  await button(page, 'Save the time').click();
  await expect(page.getByRole('alert')).toContainText('before they came');
  await checkScreen(page, 'hours');
  await leftAt.fill('13:30');
  await button(page, 'Save the time').click();
  await expect(leftAt).toBeHidden();
  await expect(page.getByRole('row', { name: /^Rosa Vega/ })).toContainText(
    '2 hours 30 minutes',
  );

  const excel = page.waitForEvent('download');
  await button(page, 'Save as Excel').click();
  const file = await (await excel).path();
  const [totals] = await readExcel(file);
  expect(totals?.data).toEqual([
    ['Name', 'Times', 'Hours'],
    ['Rosa Vega', 1, 2.5],
  ]);
});
