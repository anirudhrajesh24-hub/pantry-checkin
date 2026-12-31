// Takes the pictures for the help pages and the README, always from the practice pantry.
// Start `npm run dev` first, then run `node scripts/pictures.ts`.
import { chromium, type Page } from '@playwright/test';

const SITE = 'http://localhost:5173/';
const HELP = 'src/screens/help/pictures';

const press = (page: Page, name: string) =>
  page.getByRole('button', { name, exact: true }).click();

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
const page = await browser.newPage({
  viewport: { width: 1024, height: 768 },
  timezoneId: 'America/New_York',
});
page.setDefaultTimeout(8000);
// Always the same day, so taking them again only changes what really changed.
await page.clock.install({ time: new Date('2027-01-07T11:00:00-05:00') });

async function take(path: string) {
  // Lets fonts and the last change settle.
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(500);
  await page.screenshot({ path });
}

await page.goto(SITE);
await press(page, 'Try the practice pantry');
await press(page, 'Go to check-in');
await page.getByText("Type the family's number").waitFor();
await page.keyboard.type('10');
await take('docs/check-in.png');
await page.keyboard.type('01');
await page
  .getByRole('button', { name: 'Check in', exact: true })
  .waitFor({ timeout: 5000 });
await take(`${HELP}/checkin.png`);

await page.goto(`${SITE}#families/new`);
await page.getByRole('heading', { name: 'Coordinator PIN' }).waitFor();
await page.keyboard.type('1234');
await press(page, 'Open');
await page.getByLabel('Name', { exact: true }).fill('Rosa Maplewood');
await press(page, 'One more: Adults');
await press(page, 'One more: Adults');
await press(page, 'One more: Children');
await take(`${HELP}/add.png`);

await page.goto(`${SITE}#reports`);
await page.getByText('People served').first().waitFor();
await take(`${HELP}/reports.png`);

await page.goto(`${SITE}#copies`);
await page.getByText('No copy has been saved').waitFor();
await take(`${HELP}/copies.png`);

await browser.close();
