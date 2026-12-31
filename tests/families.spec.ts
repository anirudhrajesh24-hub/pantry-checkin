import { expect, test } from '@playwright/test';
import { button, openPractice, tapNumber } from './helpers.ts';

test.beforeEach(async ({ page }) => {
  // The real print window would stop the test, so count the times it is asked for.
  await page.addInitScript(() => {
    const counter = { printed: 0, print: () => (counter.printed += 1) };
    Object.assign(window, { print: counter.print, counter });
  });
  await openPractice(page);
  await button(page, 'Coordinator').click();
});

const printed = (page: import('@playwright/test').Page) =>
  page.evaluate(
    () => (window as unknown as { counter: { printed: number } }).counter.printed,
  );

test('add a family, print the card, then check them in', async ({ page }) => {
  await button(page, 'Add a family').click();
  await button(page, 'Save this family').click();
  await expect(page.getByText("Type the family's name.")).toBeVisible();
  await expect(page.getByText('Add at least one person.')).toBeVisible();

  await page.getByLabel('Name').fill('Test Newcomer');
  await button(page, 'One more: Adults').click();
  await button(page, 'One more: Adults').click();
  await button(page, 'One fewer: Adults').click();
  await button(page, 'One more: Children').click();
  await button(page, 'Save this family').click();
  await expect(page.getByRole('heading')).toHaveText('Test Newcomer is saved');
  await expect(page.getByText('1301', { exact: true })).toBeVisible();

  await button(page, 'Print card').click();
  await expect.poll(() => printed(page)).toBe(1);
  await page.emulateMedia({ media: 'print' });
  const card = page.getByRole('article');
  await expect(card).toHaveCount(1);
  await expect(card).toContainText('Test Newcomer');
  await expect(card.getByRole('img', { name: '1301' })).toBeVisible();
  await expect(button(page, 'Print card')).toBeHidden();
  await page.emulateMedia({ media: 'screen' });

  await button(page, 'Check them in now').click();
  await expect(page.getByText('Number 1301')).toBeVisible();
  await expect(page.getByText('1 adult, 1 child')).toBeVisible();
  await button(page, 'Check in').click();
  await expect(page.getByRole('heading', { name: 'Checked in' })).toBeVisible();
});

test('a family that may already be here gets a warning', async ({ page }) => {
  const known = await page.getByRole('link', { name: /^1003/ }).innerText();
  const name = known.split('\n').find((line) => /[a-z]/i.test(line))!;
  await button(page, 'Add a family').click();
  await page.getByLabel('Name').fill(name.toLowerCase());
  await button(page, 'One more: Adults').click();
  await button(page, 'Save this family').click();
  await expect(page.getByRole('alert')).toContainText(`1003, ${name}`);
  await button(page, 'Go back').click();
  await expect(page.getByLabel('Name')).toHaveValue(name.toLowerCase());
});

test('find a family in the list, then change it', async ({ page }) => {
  await page.getByLabel('Find by name, phone or number').fill('1003');
  await page.getByRole('link', { name: /^1003/ }).click();
  await page.getByLabel('Notes for the check-in table').fill('Test note');
  await button(page, 'Save changes').click();
  await expect(page.getByText('Changes saved')).toBeVisible();

  await button(page, 'Back to check-in').click();
  await tapNumber(page, '1003');
  await expect(page.getByText('Test note')).toBeVisible();
});

test('a family can stop coming and come back', async ({ page }) => {
  await page.getByRole('link', { name: /^1003/ }).click();
  await button(page, 'Mark as "Not coming anymore"').click();
  await expect(page.getByText('Nothing is deleted')).toBeVisible();
  await button(page, 'Yes, not coming anymore').click();
  await expect(button(page, 'Bring them back')).toBeVisible();

  await button(page, 'Back to check-in').click();
  await tapNumber(page, '1003');
  await expect(page.getByRole('alert')).toContainText('Not coming anymore');
  await button(page, 'Go back').click();

  await button(page, 'Coordinator').click();
  await page.getByRole('link', { name: /^1003/ }).click();
  await button(page, 'Bring them back').click();
  await expect(button(page, 'Bring them back')).toBeHidden();
});

test("print everyone's cards, 10 to a page", async ({ page }) => {
  await button(page, "Print everyone's cards").click();
  await page.getByRole('button', { name: /^Print \d+ cards$/ }).click();
  await expect.poll(() => printed(page)).toBe(1);
  await expect(page.locator('.card-page').first().locator('.card')).toHaveCount(10);
});
