import { expect, test } from '@playwright/test';
import { checkScreen } from './checkScreen.ts';
import { button, fromHome, openPractice, prompt, turnOn } from './helpers.ts';

test('count the line, check a family in, and see how the day is going', async ({
  page,
}) => {
  await openPractice(page);
  await turnOn(page, 'Distribution day');
  await fromHome(page, 'Distribution day');
  const line = page.getByRole('region', { name: 'In line now' }).getByRole('status');
  await expect(line).toHaveText('0');
  await button(page, 'One more in line').click();
  await button(page, 'One more in line').click();
  await expect(line).toHaveText('2');
  await expect(page.getByText('Average check-in')).toBeHidden();

  await button(page, 'Home').click();
  await page.getByRole('link', { name: 'Check families in' }).click();
  await expect(prompt(page)).toBeVisible();
  await page.keyboard.type('100');
  await page.clock.runFor(9000);
  await page.keyboard.type('1');
  await button(page, 'Check in').click();
  await expect(page.getByRole('heading', { name: 'Checked in' })).toBeVisible();

  await fromHome(page, 'Distribution day');
  await expect(line).toHaveText('1');
  await expect(page.getByText(/^Average check-in: (9|10) seconds$/)).toBeVisible();
  await page.getByText('Show these hours as a table').click();
  await expect(page.getByRole('row', { name: /^10 AM/ })).toBeVisible();
  await expect(page.getByText('Dieudonne')).toBeHidden();
  await checkScreen(page, 'distribution day');
});
