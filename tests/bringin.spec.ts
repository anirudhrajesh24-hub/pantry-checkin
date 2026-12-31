import { expect, type Page, test } from '@playwright/test';
import { button, openCoordinator, openPractice, tapNumber } from './helpers.ts';

const LIST = 'tests/files/family-list.csv';

async function chooseList(page: Page, file: Parameters<Page['setInputFiles']>[1]) {
  await page.locator('input[type=file]').setInputFiles(file);
}

test.beforeEach(async ({ page }) => {
  await openPractice(page);
  await openCoordinator(page);
  await button(page, 'Bring in a list').click();
});

test('bring in a list, check a family in, then undo the list', async ({ page }) => {
  await chooseList(page, LIST);
  await expect(page.getByLabel('Family number')).toHaveValue('0');
  await expect(page.getByLabel('Children')).toHaveValue('4');
  await button(page, 'Next').click();

  await expect(page.getByRole('heading', { name: '4 families are ready' })).toBeVisible();
  await expect(page.getByRole('alert')).toContainText("4 rows can't come in");
  const row = (name: string) => page.getByRole('row', { name });
  await expect(row('Oakwood')).toContainText('more than once');
  await expect(row('Pinewood')).toContainText('more than once');
  await expect(row('Elmwood')).toContainText('already has this number');
  await expect(row('Maplewood')).toContainText('0042');

  await button(page, 'Bring in 4 families').click();
  await expect(page.getByText('4 families are in your list')).toBeVisible();
  await button(page, 'Back to check-in').click();
  await tapNumber(page, '0042');
  await expect(page.getByRole('heading', { name: 'Test Maplewood' })).toBeVisible();
  await button(page, 'Check in').click();

  await openCoordinator(page);
  await button(page, 'Bring in a list').click();
  await button(page, 'Undo bringing in family-list.csv').click();
  await expect(page.getByRole('alert')).toContainText('takes out the 4 families');
  await button(page, 'Yes, take them out').click();
  await expect(page.getByText('3 families were taken out')).toBeVisible();
  await expect(page.getByText('1 family stayed')).toBeVisible();
});

test('nothing is saved before the last step', async ({ page }) => {
  await chooseList(page, LIST);
  await button(page, 'Next').click();
  await button(page, 'Back to check-in').click();
  await tapNumber(page, '0042');
  await expect(page.getByRole('alert')).toContainText('No family has the number 0042');
});

test('an old Excel file gets help, not an error', async ({ page }) => {
  const buffer = Buffer.from([0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1]);
  await chooseList(page, {
    name: 'list.xls',
    mimeType: 'application/vnd.ms-excel',
    buffer,
  });
  await expect(page.getByRole('alert')).toContainText('Excel Workbook (.xlsx)');
});
