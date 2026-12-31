import { expect, test } from '@playwright/test';
import { checkScreen } from './checkScreen.ts';
import { button, expectOnePage, openPractice, prompt, stubPrint } from './helpers.ts';

test('check a family in using Spanish, and keep it after a reload', async ({ page }) => {
  await openPractice(page);
  await button(page, 'Español').click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(page.getByText('Traducción en borrador')).toBeVisible();

  await page.keyboard.type('1001');
  await button(page, 'Registrar').click();
  await expect(page.getByRole('heading', { name: 'Registrada' })).toBeVisible();

  await page.reload();
  await expect(page.getByRole('heading', { name: 'Escriba el número' })).toBeVisible();
  await expect(page.getByText('Última: 1001')).toBeVisible();
  // Everything still has to fit without scrolling, and Spanish is longer.
  await expect(button(page, 'Deshacer')).toBeInViewport({ ratio: 1 });

  await button(page, 'English').click();
  await expect(prompt(page)).toBeVisible();
  await expect(button(page, 'Undo')).toBeInViewport({ ratio: 1 });
});

test('every screen fits in Spanish', async ({ page }) => {
  await stubPrint(page);
  await openPractice(page);
  await button(page, 'Español').click();
  await checkScreen(page, 'number pad');
  await page.keyboard.type('1002');
  await expect(button(page, 'Registrar de todos modos')).toBeVisible();
  await checkScreen(page, 'already came');

  for (const address of ['home', 'practice', 'help', 'help/checkin', 'help/copies']) {
    await page.evaluate((hash) => (location.hash = hash), address);
    await expect(button(page, 'Registrar de todos modos')).toBeHidden();
    await checkScreen(page, address);
  }

  await page.evaluate(() => (location.hash = 'families'));
  await expect(page.getByRole('heading', { name: 'PIN de coordinación' })).toBeVisible();
  await checkScreen(page, 'PIN');
  await page.keyboard.type('1234');
  await button(page, 'Abrir').click();
  const screens: [string, string][] = [
    ['families', 'Familias'],
    ['families/new', 'Agregar una familia'],
    ['cards', 'Imprimir todas'],
    ['reports', 'Informes'],
    ['settings', 'Ajustes'],
    ['copies', 'Copias guardadas'],
    ['bringin', 'Traiga su lista'],
  ];
  for (const [address, heading] of screens) {
    await page.evaluate((hash) => (location.hash = hash), address);
    await expect(page.getByRole('heading', { name: heading }).first()).toBeVisible();
    for (const part of await page.locator('.setting summary').all()) await part.click();
    await checkScreen(page, address);
  }

  await page.evaluate(() => (location.hash = 'reports'));
  await button(page, 'Imprimir este informe').click();
  await page.emulateMedia({ media: 'print' });
  await expect(page.getByRole('article')).toContainText('Solo totales.');
  await expectOnePage(page.getByRole('article'));
});
