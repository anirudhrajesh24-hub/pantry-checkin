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
