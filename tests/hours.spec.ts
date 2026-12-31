import { expect, test } from '@playwright/test';
import { checkScreen } from './checkScreen.ts';
import { button, fromHome, openPractice, turnOn } from './helpers.ts';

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
