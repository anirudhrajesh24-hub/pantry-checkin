import { readFile } from 'node:fs/promises';
import { createServer, type Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import { extname, join } from 'node:path';
import { expect, test } from '@playwright/test';
import { button, openCoordinator, prompt, tapNumber } from './helpers.ts';

const TYPES: Record<string, string> = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
};

/** Serves the built site. Raising `version` makes it look like a new one came out. */
const site = { version: 1 };
let server: Server;

test.beforeAll(async () => {
  server = createServer((request, answer) => {
    const path = request.url === '/' ? '/index.html' : (request.url ?? '').split('?')[0]!;
    readFile(join('dist', path)).then(
      (file) => {
        answer.setHeader('Content-Type', TYPES[extname(path)] ?? 'text/plain');
        answer.end(path === '/sw.js' ? `${String(file)}\n// ${site.version}` : file);
      },
      () => answer.writeHead(404).end(),
    );
  });
  await new Promise<void>((done) => server.listen(0, done));
});

test.afterAll(() => {
  server.closeAllConnections();
  server.close();
});

test('a new version waits for a coordinator, and never interrupts a check-in', async ({
  page,
}) => {
  await page.goto(`http://localhost:${(server.address() as AddressInfo).port}/`);
  await button(page, 'Try the practice pantry').click();
  await button(page, 'Go to check-in').click();
  await page.evaluate(() => navigator.serviceWorker.ready);
  await page.reload();
  await expect(prompt(page)).toBeVisible();
  // A reload would wipe this mark.
  await page.evaluate(() => Object.assign(window, { sameVisit: true }));

  await tapNumber(page, '1001');
  await expect(button(page, 'Check in')).toBeVisible();
  site.version = 2;
  await page.evaluate(async () => {
    const saved = await navigator.serviceWorker.ready;
    await saved.update();
  });
  await expect
    .poll(() =>
      page.evaluate(async () => !!(await navigator.serviceWorker.ready).waiting),
    )
    .toBe(true);
  await button(page, 'Check in').click();
  await expect(page.getByRole('heading', { name: 'Checked in' })).toBeVisible();

  await openCoordinator(page);
  await page.getByRole('link', { name: 'Settings' }).click();
  await expect(page.getByText('A new version of this site is ready')).toBeVisible();
  expect(await page.evaluate(() => 'sameVisit' in window)).toBe(true);
  const reloaded = page.waitForEvent('load');
  await button(page, 'Update now').click();
  await reloaded;
});
