import { expect, test } from '@playwright/test';
import { button, openCoordinator, openPractice, tapNumber } from './helpers.ts';

test('a whole visit never asks another address for anything', async ({
  page,
  baseURL,
}) => {
  const outside: string[] = [];
  const blocked: string[] = [];
  page.on('request', (request) => {
    const url = request.url();
    if (!url.startsWith(baseURL!) && !/^(data|blob):/.test(url)) outside.push(url);
  });
  page.on('console', (message) => {
    if (/content security policy/i.test(message.text())) blocked.push(message.text());
  });

  await openPractice(page);
  await tapNumber(page, '1001');
  await button(page, 'Check in').click();
  await button(page, 'Undo').click();
  await openCoordinator(page);
  await page.getByRole('link', { name: 'Reports' }).click();
  const download = page.waitForEvent('download');
  await button(page, 'Save as Excel').click();
  await download;

  expect(outside).toEqual([]);
  expect(blocked).toEqual([]);
});

test('the browser refuses to send data to another address', async ({ page }) => {
  await page.goto('/');
  const sent = await page.evaluate(() =>
    fetch('https://example.com/', { mode: 'no-cors', method: 'POST', body: 'test' }).then(
      () => 'sent',
      () => 'refused',
    ),
  );
  expect(sent).toBe('refused');
  // Being offline would refuse it too, so check that the policy is the reason.
  const reason = page.evaluate(
    () =>
      new Promise((done) => {
        addEventListener('securitypolicyviolation', (event) =>
          done(event.effectiveDirective),
        );
        void fetch('https://example.com/').catch(() => {});
      }),
  );
  expect(await reason).toBe('connect-src');
});
