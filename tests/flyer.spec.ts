import { expect, test } from '@playwright/test';
import { checkScreen } from './checkScreen.ts';
import {
  button,
  expectOnePage,
  openCoordinator,
  openPractice,
  prints,
  stubPrint,
  turnOn,
} from './helpers.ts';

const LONG_NAME = 'Upper Ferncliff and Alder Valley Community Food Pantry';

test('make a flyer without the holiday, and copy the short version', async ({ page }) => {
  // Safari has no way to allow this in a test, so the copied words are kept here.
  await page.addInitScript(() => {
    const kept = window as unknown as { copied: string };
    const writeText = async (text: string) => void (kept.copied = text);
    Object.defineProperty(navigator, 'clipboard', { value: { writeText } });
  });
  await stubPrint(page);
  await openPractice(page);
  await openCoordinator(page);
  await page.getByRole('link', { name: 'Settings' }).click();
  await page.getByText('Pantry name', { exact: true }).click();
  await page.getByLabel('New pantry name').fill(LONG_NAME);
  await button(page, 'Save').click();
  await button(page, 'Back to check-in').click();
  await turnOn(page, 'Flyer');
  await openCoordinator(page);
  await page.getByRole('link', { name: 'Extras' }).click();
  await page.getByRole('link', { name: 'Flyer' }).click();

  await page.getByLabel('Where is the pantry?').fill('120 Alder Street, Ferncliff');
  await page.getByLabel('Tuesday, January 12').uncheck();
  await checkScreen(page, 'flyer');
  await button(page, 'Copy the words').click();
  await expect(page.getByText('Copied', { exact: true })).toBeVisible();
  const copied = await page.evaluate(
    () => (window as unknown as { copied: string }).copied,
  );
  expect(copied).toContain(`${LONG_NAME} is open Thu, Jan 7; Thu, Jan 14;`);
  expect(copied).toContain('10:00 AM to 12:00 PM. 120 Alder Street, Ferncliff');

  // The most a flyer can hold: every day, and as long an address as the box takes.
  await page.getByLabel('Tuesday, January 12').check();
  await page.getByLabel('Where is the pantry?').fill('Long Street Name '.repeat(8));
  await button(page, 'Print the flyer').click();
  await expect.poll(() => prints(page)).toBe(1);
  await page.emulateMedia({ media: 'print' });
  const paper = page.getByRole('article');
  await expect(paper).toContainText('Tuesday, January 12');
  await expect(paper).toContainText('These families are not real.');
  await expectOnePage(paper);
});
