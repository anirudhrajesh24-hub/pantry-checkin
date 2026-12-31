import { expect, test } from '@playwright/test';
import {
  button,
  openPractice,
  prompt,
  setUpPantry,
  tapNumber,
  todayCount,
  fromHome,
} from './helpers.ts';

test('practice remembers where you were, starts over, and lets you leave', async ({
  page,
}) => {
  await openPractice(page);
  const band = page.getByText('Practice pantry. These families are not real.');
  await expect(band).toBeVisible();
  const before = await todayCount(page);

  await tapNumber(page, '1001');
  await button(page, 'Check in').click();
  await expect.poll(() => todayCount(page)).toBe(before + 1);
  await page.reload();
  expect(await todayCount(page)).toBe(before + 1);

  await button(page, 'Things to try').click();
  await button(page, 'Start practice over').click();
  await expect(page.getByText('will be erased')).toBeVisible();
  await button(page, 'Yes, start over').click();
  await button(page, 'Go to check-in').click();
  await expect(prompt(page)).toBeVisible();
  expect(await todayCount(page)).toBe(before);

  await button(page, 'Things to try').click();
  await button(page, 'Leave practice').click();
  await expect(button(page, 'Try the practice pantry')).toBeVisible();
  await expect(band).toBeHidden();
});

test('a real pantry can practice and come back to its own families', async ({ page }) => {
  await setUpPantry(page);
  await fromHome(page, 'Get help');
  await button(page, 'Practice with made-up families').click();
  await expect(page.getByRole('heading', { name: 'Three things to try' })).toBeVisible();
  await button(page, 'Leave practice').click();
  await expect(prompt(page)).toBeVisible();
  await expect(page.getByRole('banner')).toContainText('Test Pantry');
  expect(await todayCount(page)).toBe(0);
});

test('leaving practice at the very first moment still goes back', async ({ page }) => {
  await setUpPantry(page);
  await fromHome(page, 'Get help');
  // Faster than a person, so it finds out what happens while the pantry is still opening.
  await page.evaluate(() => {
    const watcher = new MutationObserver(() => {
      const all = [...document.querySelectorAll('button')];
      const leave = all.find((one) => one.textContent === 'Leave practice');
      if (!leave) return;
      watcher.disconnect();
      leave.click();
    });
    watcher.observe(document.body, { childList: true, subtree: true });
  });
  await button(page, 'Practice with made-up families').click();
  await expect(prompt(page)).toBeVisible();
  // Long enough for a pantry that opens late to take over.
  await page.waitForTimeout(2500);
  await expect(page.getByRole('banner')).toContainText('Test Pantry');
});
