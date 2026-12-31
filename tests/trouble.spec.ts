import { expect, test } from '@playwright/test';
import { button, openPractice, tapNumber, todayCount } from './helpers.ts';

test('a full device says so, and does not pretend the visit was saved', async ({
  page,
}) => {
  await openPractice(page);
  const before = await todayCount(page);
  await tapNumber(page, '1001');
  await page.evaluate(() => {
    IDBObjectStore.prototype.add = () => {
      throw new DOMException('no room', 'QuotaExceededError');
    };
  });
  await button(page, 'Check in').click();
  await expect(page.getByRole('alert')).toContainText('out of space');
  await expect(page.getByRole('heading', { name: 'Checked in' })).toBeHidden();
  await button(page, 'Try again').click();
  await expect.poll(() => todayCount(page)).toBe(before);
});

test('a browser that will not save says what to do', async ({ page }) => {
  await page.addInitScript(() => {
    IDBFactory.prototype.open = () => {
      throw new DOMException('not here', 'InvalidStateError');
    };
  });
  await page.goto('/');
  await expect(page.getByRole('alert')).toContainText('private window');
});
