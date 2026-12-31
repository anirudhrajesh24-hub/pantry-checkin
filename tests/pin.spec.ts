import { expect, test } from '@playwright/test';
import { button, openPractice, prompt, setUpPantry, typePin } from './helpers.ts';

test('set up a pantry, and it is still there after a reload', async ({ page }) => {
  await setUpPantry(page);
  await expect(page.getByText('Test Pantry')).toBeVisible();
  await expect(page.getByText('These families are not real')).toBeHidden();
  await page.reload();
  await expect(page.getByText('Test Pantry')).toBeVisible();
});

test('two PINs that do not match have to be chosen again', async ({ page }) => {
  await page.goto('/');
  await button(page, 'Set up my pantry').click();
  await page.getByLabel('Pantry name').fill('Test Pantry');
  await button(page, 'Next').click();
  await button(page, 'Next').click();
  await typePin(page, 'Choose a coordinator PIN', '4821', 'Next');
  await typePin(page, 'Type the same PIN again', '4812', 'Save this PIN');
  await expect(page.getByRole('alert')).toContainText('did not match');
});

test('volunteers can not get past the PIN, even by typing an address', async ({
  page,
}) => {
  await openPractice(page);
  const pages = ['families', 'families/new', 'families/1001', 'cards', 'reports'];
  for (const hash of [...pages, 'settings', 'settings/pin', 'bringin', 'copies']) {
    await page.goto(`/#${hash}`);
    await expect(page.getByRole('heading', { name: 'Coordinator PIN' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Reports' })).toBeHidden();
  }
  // This one is a volunteer screen, but only once a coordinator has allowed it.
  await page.goto('/#add');
  await expect(prompt(page)).toBeVisible();
});

test('wrong PINs slow down, and reloading does not help', async ({ page }) => {
  await setUpPantry(page);
  await button(page, 'Coordinator').click();
  for (let tries = 1; tries <= 4; tries += 1) {
    await typePin(page, 'Coordinator PIN', '1111', 'Open');
    await expect(page.getByRole('alert')).toContainText('not the PIN');
  }
  await typePin(page, 'Coordinator PIN', '1111', 'Open');
  await expect(page.getByRole('alert')).toContainText('Too many wrong tries');
  await page.reload();
  await typePin(page, 'Coordinator PIN', '4821', 'Open');
  await expect(page.getByRole('alert')).toContainText('Too many wrong tries');
});

test('a forgotten PIN can be replaced with the recovery code', async ({ page }) => {
  const code = await setUpPantry(page);
  await button(page, 'Coordinator').click();
  await button(page, 'Forgot the PIN?').click();
  await page.getByLabel('Type your recovery code').fill('AAAA');
  await button(page, 'Next').click();
  await expect(page.getByRole('alert')).toContainText('not the recovery code');

  await page.getByLabel('Type your recovery code').fill(code.toLowerCase());
  await button(page, 'Next').click();
  await typePin(page, 'Choose a coordinator PIN', '9876', 'Next');
  await typePin(page, 'Type the same PIN again', '9876', 'Save this PIN');
  await button(page, 'I have a copy').click();
  await expect(page.getByRole('heading', { name: 'Families' })).toBeVisible();

  await button(page, 'Back to check-in').click();
  await button(page, 'Coordinator').click();
  await typePin(page, 'Coordinator PIN', '9876', 'Open');
  await expect(page.getByRole('heading', { name: 'Families' })).toBeVisible();
});

test('coordinator screens lock after 10 minutes without use', async ({ page }) => {
  await page.clock.install({ time: new Date('2027-01-07T10:30:00') });
  await openPractice(page);
  await button(page, 'Coordinator').click();
  await typePin(page, 'Coordinator PIN', '1234', 'Open');
  await expect(page.getByRole('heading', { name: 'Families' })).toBeVisible();
  await page.clock.fastForward('09:00');
  await page.getByLabel('Find by name').press('a');
  await page.clock.fastForward('09:00');
  await expect(page.getByRole('heading', { name: 'Families' })).toBeVisible();
  await page.clock.fastForward('01:10');
  await expect(prompt(page)).toBeVisible();
});
