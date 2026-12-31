import { expect, test } from '@playwright/test';
import { button, openPractice, prompt } from './helpers.ts';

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
