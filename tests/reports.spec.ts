import { readFile } from 'node:fs/promises';
import { expect, type Page, test } from '@playwright/test';
import { button, openCoordinator, openPractice, prints, stubPrint } from './helpers.ts';

test.beforeEach(async ({ page }) => {
  await stubPrint(page);
  await openPractice(page);
  await openCoordinator(page);
  await page.getByRole('link', { name: 'Reports' }).click();
});

/** The big number beside a label, such as Visits. */
async function total(page: Page, label: string): Promise<number> {
  const row = page.locator('.total', { has: page.getByText(label, { exact: true }) });
  return Number((await row.locator('.total-number').innerText()).replace(',', ''));
}

test('a report opens on this month, already filled in', async ({ page }) => {
  await expect(
    page.getByRole('heading', { name: 'January 1 to January 7' }),
  ).toBeVisible();
  expect(await total(page, 'Visits')).toBeGreaterThan(40);
  expect(await total(page, 'People served')).toBeGreaterThan(await total(page, 'Visits'));
});

test('last month, and dates you choose', async ({ page }) => {
  await button(page, 'Last month').click();
  await expect(page.getByRole('heading', { name: 'December 1 to' })).toBeVisible();
  const december = await total(page, 'Visits');

  await button(page, 'Choose dates').click();
  await page.getByLabel('First day').fill('2026-12-01');
  await page.getByLabel('Last day').fill('2026-12-31');
  await expect(page.getByRole('heading', { name: 'December 1 to' })).toBeVisible();
  await expect.poll(() => total(page, 'Visits')).toBe(december);

  await page.getByLabel('Last day').fill('2026-11-01');
  await expect(page.getByRole('alert')).toContainText("can't be before the first day");
});

test('the table shows the same visits as the chart', async ({ page }) => {
  await button(page, 'Last month').click();
  await expect(page.getByRole('heading', { name: 'December 1 to' })).toBeVisible();
  await page.getByText('Show these visits as a table').click();
  const counts = await page.locator('.chart-table td').allInnerTexts();
  const sum = counts.reduce((all, count) => all + Number(count), 0);
  expect(sum).toBe(await total(page, 'Visits'));
});

test('save as Excel and as CSV', async ({ page }) => {
  const visits = await total(page, 'Visits');

  const excel = page.waitForEvent('download');
  await button(page, 'Save as Excel').click();
  expect((await excel).suggestedFilename()).toBe('visits 2027-01-01 to 2027-01-07.xlsx');

  const csv = page.waitForEvent('download');
  await button(page, 'Save as CSV').click();
  const lines = (await readFile(await (await csv).path(), 'utf8')).trim().split('\r\n');
  expect(lines).toHaveLength(visits + 1);
  expect(lines[1]).toMatch(/"=""1\d\d\d"""/);
});

test('the printed page has totals and no family names', async ({ page }) => {
  await button(page, 'Print this report').click();
  await expect.poll(() => prints(page)).toBe(1);
  await page.emulateMedia({ media: 'print' });
  const paper = page.getByRole('article');
  await expect(paper).toContainText('Practice pantry. These families are not real.');
  await expect(paper).toContainText('Totals only.');
  // Everything has to fit, because what is cut off would be lost without a word.
  const measure = () =>
    paper.evaluate((node) => ({
      height: node.clientHeight,
      needs: node.scrollHeight,
      parts: [...node.querySelectorAll('*')].map((part) => {
        const { top, bottom, width } = part.getBoundingClientRect();
        const from = node.getBoundingClientRect().top;
        return `${part.tagName}.${part.getAttribute('class')} ${Math.round(top - from)} to ${Math.round(bottom - from)}, ${Math.round(width)} wide`;
      }).filter((line) => !/^(g|text|rect|TR|path)/.test(line)),
      fonts: [...document.fonts].map((font) => `${font.family} ${font.weight} ${font.status}`),
    }));
  const first = await measure();
  if (first.needs > first.height) {
    console.log('SPILL first', JSON.stringify(first, null, 1));
    await page.waitForTimeout(500);
    const later = await measure();
    console.log('SPILL later', later.needs, later.height);
  }
  expect(first.needs).toBeLessThanOrEqual(first.height);
});
