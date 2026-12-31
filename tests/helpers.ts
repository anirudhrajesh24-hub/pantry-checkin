import { expect, type Page } from '@playwright/test';

/** A Thursday morning while the practice pantry is open. */
export const THURSDAY = new Date('2027-01-07T11:00:00-05:00');

export async function openPractice(page: Page) {
  await page.clock.install({ time: THURSDAY });
  await page.goto('/');
  await button(page, 'Try the practice pantry').click();
  await button(page, 'Go to check-in').click();
  await expect(prompt(page)).toBeVisible();
}

export const prompt = (page: Page) =>
  page.getByRole('heading', { name: "Type the family's number" });

export const button = (page: Page, name: string) =>
  page.getByRole('button', { name, exact: true });

export async function tapNumber(page: Page, number: string) {
  for (const digit of number) await button(page, digit).click();
}

export async function todayCount(page: Page): Promise<number> {
  const text = await page.getByText(/^Today: /).innerText();
  return Number(/(\d+) famil/.exec(text)?.[1]);
}

/** The real print window would stop a test, so this only counts how often it opens. */
export async function stubPrint(page: Page) {
  await page.addInitScript(() => {
    const counter = window as unknown as { prints: number };
    counter.prints = 0;
    window.print = () => void (counter.prints += 1);
  });
}

export const prints = (page: Page) =>
  page.evaluate(() => (window as unknown as { prints: number }).prints);

/** Opens the coordinator screens with the practice PIN. */
export async function openCoordinator(page: Page) {
  await button(page, 'Coordinator').click();
  await expect(page.getByRole('heading', { name: 'Coordinator PIN' })).toBeVisible();
  await page.keyboard.type('1234');
  await button(page, 'Open').click();
  await expect(page.getByRole('link', { name: 'Reports' })).toBeVisible();
}
