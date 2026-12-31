import { expect, test } from '@playwright/test';

test('the site opens', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle('Pantry Check-In');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});
