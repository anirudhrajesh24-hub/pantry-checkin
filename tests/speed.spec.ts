import { expect, type Page, test } from '@playwright/test';
import { button, prompt, setUpPantry, THURSDAY, typePin, fromHome } from './helpers.ts';

const FAMILIES = 2500;
const VISITS = 26_000;

/** Writes a big invented pantry straight into the browser, spread over the last year. */
async function fillPantry(page: Page) {
  await page.evaluate(
    async ({ families, visits, now }) => {
      const open = indexedDB.open('pantry-checkin-pantry');
      await new Promise((done) => (open.onsuccess = done));
      const save = open.result.transaction(['families', 'visits'], 'readwrite');
      const household = { adults: 2, children: 1, seniors: 0 };
      for (let at = 0; at < families; at += 1) {
        save.objectStore('families').add({
          id: String(1001 + at),
          name: `Test Family ${1001 + at}`,
          household,
          phone: '555-0100',
          address: '',
          language: '',
          notes: '',
          joinedOn: '2026-01-01',
          notComing: false,
          importId: null,
        });
      }
      for (let at = 0; at < visits; at += 1) {
        const moment = new Date(now - (Math.floor(at / 72) + 1) * 86_400_000);
        save.objectStore('visits').add({
          id: `visit-${at}`,
          familyId: String(1001 + ((at * 7) % families)),
          at: moment.toISOString(),
          date: moment.toISOString().slice(0, 10),
          household,
          undoneAt: null,
          anyway: false,
        });
      }
      await new Promise((done) => (save.oncomplete = done));
      open.result.close();
    },
    { families: FAMILIES, visits: VISITS, now: THURSDAY.getTime() },
  );
}

/** Milliseconds inside the page from doing something until some text is on screen. */
const timeUntil = (page: Page, key: string, name: string) =>
  page.evaluate(
    ({ press, text }) =>
      new Promise<number>((done) => {
        const started = performance.now();
        const look = () => {
          if (document.querySelector('main')?.textContent?.includes(text)) {
            done(performance.now() - started);
          } else requestAnimationFrame(look);
        };
        const named = [...document.querySelectorAll('button')].find(
          (each) => each.textContent === press,
        );
        named!.click();
        look();
      }),
    { press: key, text: name },
  );

/** The same, but the clock starts when something is typed into a box. */
const timeFromTyping = (page: Page, name: string) =>
  page.evaluate(
    (text) =>
      new Promise<number>((done) => {
        const start = () => {
          const started = performance.now();
          const look = () => {
            if (document.querySelector('main')?.textContent?.includes(text)) {
              done(performance.now() - started);
            } else requestAnimationFrame(look);
          };
          look();
        };
        window.addEventListener('input', start, { once: true, capture: true });
      }),
    name,
  );

test('stays quick with 2,500 families and 26,000 visits', async ({ page }) => {
  await setUpPantry(page);
  await fillPantry(page);
  await page.clock.setSystemTime(THURSDAY);
  await page.reload();
  await expect(prompt(page)).toBeVisible();
  await expect(button(page, '2')).toBeEnabled();

  await page.keyboard.type('349');
  const lookUp = await timeUntil(page, '2', 'Test Family 3492');
  await button(page, 'Not this family').click();

  await fromHome(page, 'Coordinator');
  await typePin(page, 'Coordinator PIN', '4821', 'Open');
  await page.getByRole('link', { name: 'Reports' }).click();
  await button(page, 'Choose dates').click();
  await page.getByLabel('Last day').fill('2027-01-07');
  const timing = timeFromTyping(page, '26,000');
  await page.getByLabel('First day').fill('2026-01-08');
  const report = Math.round(await timing);

  const measured = `family ${Math.round(lookUp)} ms, report ${report} ms`;
  test.info().annotations.push({ type: 'speed', description: measured });
  expect(lookUp).toBeLessThan(100);
  expect(report).toBeLessThan(2000);
});
