import { expect, type Page, test } from '@playwright/test';
import { toSVG } from 'bwip-js/node';
import { checkScreen } from './checkScreen.ts';
import { button, openPractice, prompt, turnOn } from './helpers.ts';

/**
 * Stands in for a camera that sees a white table, and a card once it is held up.
 * WebKit froze about a third of the videos made this way, with none of our code involved.
 * There, the site gets the picture without the video in between. Chromium tests both.
 */
async function pretendCamera(page: Page, id: string, videoFreezes: boolean) {
  const svg = toSVG({ bcid: 'code128', text: id, height: 12, scale: 4 });
  await page.addInitScript(
    ({ card, skipVideo }) => {
      const picture = new Image();
      picture.src = card;
      const canvas = document.createElement('canvas');
      canvas.width = 1280;
      canvas.height = 720;
      const pen = canvas.getContext('2d')!;
      const shared = window as unknown as { holdUpCard: boolean; camera: MediaStream };
      const draw = () => {
        pen.fillStyle = '#ddd';
        pen.fillRect(0, 0, 1280, 720);
        if (shared.holdUpCard) pen.drawImage(picture, 390, 290, 500, 140);
      };
      // Like a real camera, it only runs once it is asked for, and at an ordinary speed.
      // Drawing all the time kept slow computers too busy to look at the picture.
      const getUserMedia = async () => {
        draw();
        setInterval(draw, 100);
        return (shared.camera = canvas.captureStream(10));
      };
      Object.defineProperty(navigator, 'mediaDevices', { value: { getUserMedia } });
      if (!skipVideo) return;
      const pens = CanvasRenderingContext2D.prototype;
      const { drawImage } = pens;
      pens.drawImage = function (
        this: CanvasRenderingContext2D,
        from,
        ...where: number[]
      ) {
        const seen = from instanceof HTMLVideoElement ? canvas : from;
        Reflect.apply(drawImage, this, [seen, ...where]);
      } as typeof drawImage;
    },
    { card: `data:image/svg+xml,${encodeURIComponent(svg)}`, skipVideo: videoFreezes },
  );
}

/** Asks the camera itself, because a light left on would worry people. */
const cameraIsOn = (page: Page) =>
  page.evaluate(() => {
    const { camera } = window as unknown as { camera: MediaStream | undefined };
    return camera?.getTracks().some((track) => track.readyState === 'live') ?? false;
  });

test('hold a card up to the camera and check the family in', async ({
  page,
  browserName,
}) => {
  await pretendCamera(page, '1001', browserName === 'webkit');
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
