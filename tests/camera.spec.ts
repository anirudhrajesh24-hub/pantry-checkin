import { expect, type Page, test } from '@playwright/test';
import { toSVG } from 'bwip-js/node';
import { checkScreen } from './checkScreen.ts';
import { button, openPractice, prompt, turnOn } from './helpers.ts';

/** Stands in for a camera that sees a white table, and a card once it is held up. */
async function pretendCamera(page: Page, id: string) {
  const svg = toSVG({ bcid: 'code128', text: id, height: 12, scale: 4 });
  await page.addInitScript(
    (card) => {
      const picture = new Image();
      picture.src = card;
      const canvas = document.createElement('canvas');
      canvas.width = 1280;
      canvas.height = 720;
      const pen = canvas.getContext('2d')!;
      const shared = window as unknown as { holdUpCard: boolean; cameraIsOn: boolean };
      const draw = () => {
        pen.fillStyle = '#ddd';
        pen.fillRect(0, 0, 1280, 720);
        if (shared.holdUpCard) pen.drawImage(picture, 390, 290, 500, 140);
        requestAnimationFrame(draw);
      };
      draw();
      const getUserMedia = async () => {
        const stream = canvas.captureStream(20);
        const [track] = stream.getTracks();
        const stop = track!.stop.bind(track);
        track!.stop = () => {
          shared.cameraIsOn = false;
          stop();
        };
        shared.cameraIsOn = true;
        return stream;
      };
      Object.defineProperty(navigator, 'mediaDevices', { value: { getUserMedia } });
    },
    `data:image/svg+xml,${encodeURIComponent(svg)}`,
  );
}

const cameraIsOn = (page: Page) =>
  page.evaluate(() => (window as unknown as { cameraIsOn: boolean }).cameraIsOn);

test('hold a card up to the camera and check the family in', async ({ page }) => {
  await pretendCamera(page, '1001');
  await openPractice(page);
  await expect(button(page, 'Scan with the camera')).toBeHidden();
  await turnOn(page, 'Scan with the camera');
  await expect(prompt(page)).toBeVisible();
  await button(page, 'Scan with the camera').click();
  await expect(page.getByRole('heading', { name: 'Hold the card up' })).toBeVisible();
  await checkScreen(page, 'camera');
  await expect.poll(() => cameraIsOn(page)).toBe(true);

  await page.evaluate(() => {
    (window as unknown as { holdUpCard: boolean }).holdUpCard = true;
  });
  await expect(page.getByRole('heading', { name: 'Dieudonne Louissaint' })).toBeVisible();
  await expect.poll(() => cameraIsOn(page)).toBe(false);
  await button(page, 'Check in').click();
  await expect(page.getByRole('heading', { name: 'Checked in' })).toBeVisible();
  // One more button must not push Undo off the screen.
  await expect(prompt(page)).toBeVisible({ timeout: 10_000 });
  await expect(button(page, 'Undo')).toBeInViewport({ ratio: 1 });
});

test('typing still works when the camera is refused', async ({ page }) => {
  await page.addInitScript(() => {
    const getUserMedia = () => Promise.reject(new DOMException('No', 'NotAllowedError'));
    Object.defineProperty(navigator, 'mediaDevices', { value: { getUserMedia } });
  });
  await openPractice(page);
  await turnOn(page, 'Scan with the camera');
  await button(page, 'Scan with the camera').click();
  await expect(page.getByRole('alert')).toContainText('not letting this site use');
  await page.keyboard.type('1001');
  await expect(page.getByRole('heading', { name: 'Dieudonne Louissaint' })).toBeVisible();
});
