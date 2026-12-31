import { expect, type Locator, type Page } from '@playwright/test';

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
  await fromHome(page, 'Coordinator');
  await expect(page.getByRole('heading', { name: 'Coordinator PIN' })).toBeVisible();
  await page.keyboard.type('1234');
  await button(page, 'Open').click();
  await expect(page.getByRole('link', { name: 'Reports' })).toBeVisible();
}

/** Turns on one of the extra tools, and ends on check-in. */
export async function turnOn(page: Page, tool: string) {
  await openCoordinator(page);
  await page.getByRole('link', { name: 'Settings' }).click();
  await page.getByText('Extra tools', { exact: true }).click();
  await page.getByLabel(tool, { exact: true }).check();
  await button(page, 'Back to check-in').click();
}

/** Sets up an empty pantry of its own and leaves the check-in screen open. */
export async function setUpPantry(page: Page, pin = '4821'): Promise<string> {
  await page.goto('/');
  await button(page, 'Set up my pantry').click();
  await page.getByLabel('Pantry name').fill('Test Pantry');
  await button(page, 'Next').click();
  await button(page, 'Next').click();
  await typePin(page, 'Choose a coordinator PIN', pin, 'Next');
  await typePin(page, 'Type the same PIN again', pin, 'Save this PIN');
  const code = await page.locator('.recovery-code').innerText();
  await button(page, 'I have a copy').click();
  await expect(prompt(page)).toBeVisible();
  return code;
}

export async function typePin(page: Page, title: string, pin: string, action: string) {
  await expect(page.getByRole('heading', { name: title })).toBeVisible();
  await page.keyboard.type(pin);
  await button(page, action).click();
}

/** Goes to one of the places on Home, such as Coordinator. */
export async function fromHome(page: Page, place: string) {
  await button(page, 'Home').click();
  await page.getByRole('link', { name: new RegExp(`^${place}`) }).click();
}

/**
 * Everything has to fit, because what is cut off would be lost without a word. Measured
 * part by part, because Safari's own total is sometimes a pixel off.
 */
export async function expectOnePage(paper: Locator) {
  const roomLeft = await paper.evaluate((sheet) => {
    const margin = Number.parseFloat(getComputedStyle(sheet).paddingBottom);
    const ends = [...sheet.querySelectorAll('*')].map(
      (part) => part.getBoundingClientRect().bottom,
    );
    return sheet.getBoundingClientRect().bottom - margin - Math.max(...ends);
  });
  expect(roomLeft).toBeGreaterThan(-1);
}
