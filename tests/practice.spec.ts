import { expect, test } from '@playwright/test';
import { button, openPractice, prompt, tapNumber, todayCount } from './helpers.ts';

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
