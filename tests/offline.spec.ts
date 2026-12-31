import { expect, test } from '@playwright/test';
import { button, openPractice, tapNumber, todayCount } from './helpers.ts';

test('check in without internet, reload, and the visit is still there', async ({
  page,
  context,
}) => {
  await openPractice(page);
  await page.evaluate(() => navigator.serviceWorker.ready);
  // The first visit saves the site. From the second one on, it needs no internet.
  await page.reload();
  const before = await todayCount(page);

  await context.setOffline(true);
  await tapNumber(page, '1001');
  await button(page, 'Check in').click();
  await expect(page.getByRole('heading', { name: 'Checked in' })).toBeVisible();
  await page.reload();
  await expect.poll(() => todayCount(page)).toBe(before + 1);
  await expect(page.getByText('Last: 1001')).toBeVisible();

  await context.setOffline(false);
});
