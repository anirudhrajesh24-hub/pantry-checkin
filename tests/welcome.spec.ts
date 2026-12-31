import { expect, test } from '@playwright/test';
import { button } from './helpers.ts';

test('both choices are in sight, in English and in Spanish', async ({ page }) => {
  await page.goto('/');
  await expect(button(page, 'Try the practice pantry')).toBeInViewport({ ratio: 1 });
  await expect(button(page, 'Set up my pantry')).toBeInViewport({ ratio: 1 });
  await button(page, 'Español').click();
  await expect(button(page, 'Probar la despensa de práctica')).toBeInViewport({
    ratio: 1,
  });
  await expect(button(page, 'Preparar mi despensa')).toBeInViewport({ ratio: 1 });
});

test('the tablet picture plays once and then stays still', async ({ page }) => {
  await page.goto('/');
  const tablet = page.locator('.demo-screen');
  await expect(tablet).toContainText('Checked in');
  // Movement that goes on for longer than 5 seconds would need a way to stop it.
  await page.waitForTimeout(2000);
  await expect(tablet).toContainText('Checked in');
});

test('people who turned motion off see a still picture', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('.demo-screen')).toContainText('Rosa Maplewood');
  await page.waitForTimeout(2500);
  await expect(page.locator('.demo-screen')).not.toContainText('Checked in');
});

test('nothing overlaps when the page is zoomed to 200%', async ({ page }) => {
  // Zooming in is the same to a page as a screen of half the size.
  await page.setViewportSize({ width: 512, height: 384 });
  await page.goto('/');
  const card = await page.locator('.fact-cards').boundingBox();
  const lock = await page.locator('.fact-private').boundingBox();
  expect(lock!.y).toBeGreaterThanOrEqual(card!.y + card!.height);
  const sideways = () =>
    page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  expect(await sideways()).toBe(0);
});
