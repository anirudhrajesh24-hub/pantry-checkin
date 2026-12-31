import { expect, test } from '@playwright/test';
import { button, openPractice, tapNumber } from './helpers.ts';

test('a normal check-in takes exactly 5 taps', async ({ page }) => {
  await openPractice(page);
  await page.evaluate(() => {
    const counter = { taps: 0 };
    Object.assign(window, { counter });
    window.addEventListener('click', () => (counter.taps += 1), { capture: true });
  });

  await tapNumber(page, '1001');
  await button(page, 'Check in').click();
  await expect(page.getByRole('heading', { name: 'Checked in' })).toBeVisible();

  const taps = await page.evaluate(
    () => (window as unknown as { counter: { taps: number } }).counter.taps,
  );
  expect(taps).toBe(5);
});
