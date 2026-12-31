import { expect, type Page, test } from '@playwright/test';
import { button } from './helpers.ts';

/** Makes the browser answer the way an iPad does. */
const pretendIpad = (page: Page, fromHomeScreen: boolean) =>
  page.addInitScript((standalone) => {
    Object.defineProperty(navigator, 'standalone', { value: standalone });
    Object.defineProperty(navigator, 'maxTouchPoints', { value: 5 });
  }, fromHomeScreen);

test('on an iPad, the Home Screen comes before setup', async ({ page }) => {
  await pretendIpad(page, false);
  await page.goto('/');
  await button(page, 'Set up my pantry').click();
  await expect(page.getByText('Add to Home Screen')).toBeVisible();
  await expect(page.getByLabel('Pantry name')).toBeHidden();
  await button(page, 'Go back').click();
  await expect(button(page, 'Try the practice pantry')).toBeVisible();
});

test('opened from the Home Screen, setup starts right away', async ({ page }) => {
  await pretendIpad(page, true);
  await page.goto('/');
  await button(page, 'Set up my pantry').click();
  await expect(page.getByLabel('Pantry name')).toBeVisible();
});
