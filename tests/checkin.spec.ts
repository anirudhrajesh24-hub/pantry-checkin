import { expect, test } from '@playwright/test';
import { button, openPractice, prompt, tapNumber, todayCount } from './helpers.ts';

test.beforeEach(({ page }) => openPractice(page));

test('check in by typing on a keyboard, then undo', async ({ page }) => {
  const before = await todayCount(page);

  // Nothing is clicked first, and nobody presses Enter after the digits.
  await page.keyboard.type('1001');
  const checkIn = button(page, 'Check in');
  await expect(checkIn).toBeFocused();
  await expect(checkIn).toBeEnabled();
  await page.keyboard.press('Enter');

  await expect(page.getByRole('heading', { name: 'Checked in' })).toBeVisible();
  await expect(page.getByText('Last: 1001, checked in at 11:00')).toBeVisible();
  await expect.poll(() => todayCount(page)).toBe(before + 1);

  await button(page, 'Undo').click();
  await expect(page.getByText('Undone. 1001 is not checked in.')).toBeVisible();
  await expect.poll(() => todayCount(page)).toBe(before);
});

test('a wrong number says so, and the next digit starts over', async ({ page }) => {
  await tapNumber(page, '4821');
  const message = page.getByText('No family has the number 4821.');
  await expect(message).toBeVisible();
  await page.keyboard.type('1');
  await expect(message).toBeHidden();
  await expect(page.getByTestId('digit').first()).toHaveText('1');
});

test('Back and Clear fix a mistake', async ({ page }) => {
  const digits = page.getByTestId('digit');
  await tapNumber(page, '109');
  await button(page, 'Back').click();
  await expect(digits).toHaveText(['1', '0', '', '']);
  await button(page, 'Clear').click();
  await expect(digits).toHaveText(['', '', '', '']);
});

test('"Checked in" goes away by itself, and Undo stays', async ({ page }) => {
  await tapNumber(page, '1001');
  await button(page, 'Check in').click();
  await expect(page.getByRole('heading', { name: 'Checked in' })).toBeVisible();
  await page.clock.fastForward(4000);
  await expect(prompt(page)).toBeVisible();
  await expect(button(page, 'Undo')).toBeVisible();
});

test('"Checked in" makes way for the next family', async ({ page }) => {
  await tapNumber(page, '1001');
  await button(page, 'Check in').click();
  await expect(page.getByRole('heading', { name: 'Checked in' })).toBeVisible();
  await page.keyboard.type('10');
  await expect(page.getByTestId('digit')).toHaveText(['1', '0', '', '']);
});

test('Home is one tap away right after a check-in, and leads back', async ({ page }) => {
  await tapNumber(page, '1001');
  await button(page, 'Check in').click();
  await expect(page.getByRole('heading', { name: 'Checked in' })).toBeVisible();
  await button(page, 'Home').click();
  await expect(page.getByRole('heading', { name: 'What do you need?' })).toBeVisible();
  await page.getByRole('link', { name: /^Check families in/ }).click();
  await expect(prompt(page)).toBeVisible();
  await expect(page.getByText('Last: 1001')).toBeVisible();
});

test('Undo stays in sight on a screen that is too short', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 520 });
  await expect(button(page, 'Undo')).toBeInViewport({ ratio: 1 });
});

test('messages never move the number pad', async ({ page }) => {
  // In whole pixels, because browsers round the same place a little differently.
  const place = async () => {
    const box = await button(page, '5').boundingBox();
    return [Math.round(box!.x), Math.round(box!.y)];
  };
  const before = await place();
  await tapNumber(page, '9998');
  await expect(page.getByText('No family has the number 9998')).toBeVisible();
  expect(await place()).toEqual(before);

  await tapNumber(page, '1001');
  await button(page, 'Check in').click();
  await expect(page.getByRole('heading', { name: 'Checked in' })).toBeVisible();
  expect(await place()).toEqual(before);
});
