import { expect, test } from '@playwright/test';

test('the published site opens with nothing missing', async ({ page }) => {
  const problems: string[] = [];
  page.on('pageerror', (error) => problems.push(error.message));
  page.on('response', (response) => {
    if (response.status() >= 400) problems.push(`${response.status()} ${response.url()}`);
  });
  await page.goto('./', { waitUntil: 'networkidle' });
  await expect(page).toHaveTitle('Pantry Check-In');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  expect(problems).toEqual([]);
});

test('check in family 1001 on the published site, even without internet', async ({
  page,
  context,
}) => {
  await page.goto('./');
  await page.getByRole('button', { name: 'Try the practice pantry' }).click();
  await page.getByRole('button', { name: 'Go to check-in' }).click();
  await expect(page.getByRole('heading', { name: 'Type the family' })).toBeVisible();
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.reload();
  await context.setOffline(true);
  await expect(page.getByRole('button', { name: '1', exact: true })).toBeEnabled();
  await page.keyboard.type('1001');
  await page.getByRole('button', { name: 'Check in', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Checked in' })).toBeVisible();
  await page.reload();
  await expect(page.getByText('Last: 1001')).toBeVisible();
});
