import { code128, drawingSVG } from 'bwip-js/browser';
import { expect, test } from 'vitest';
import { readBarcode } from './readBarcode.ts';

/** The bars of a card the way a camera would see them: gray, with a margin. */
function picture(text: string): ImageData {
  const bars: { from: number; to: number }[] = [];
  const nothing = () => {};
  // The same drawing the cards use, but it only writes down where each bar is.
  code128(
    { bcid: 'code128', text, height: 10, scale: 3 },
    {
      ...drawingSVG(),
      init: nothing,
      end: nothing,
      line: (x: number, _y0: number, _x1: number, _y1: number, wide: number) =>
        void bars.push({ from: x - wide / 2, to: x + wide / 2 }),
    },
  );
  const margin = 40;
  const width = Math.max(...bars.map((bar) => bar.to)) + 2 * margin;
  const height = 80;
  const data = new Uint8ClampedArray(width * height * 4);
  for (let place = 0; place < width * height; place += 1) {
    const x = (place % width) - margin;
    const dark = bars.some((bar) => x >= bar.from && x < bar.to);
    data.fill(dark ? 70 : 190, place * 4, place * 4 + 4);
  }
  return { data, width, height, colorSpace: 'srgb' } as ImageData;
}

test('reads the number on a card, zeros included', () => {
  expect(readBarcode(picture('1001'))).toBe('1001');
  expect(readBarcode(picture('0042'))).toBe('0042');
});

test('ignores a barcode that is not one of our cards', () => {
  expect(readBarcode(picture('036000291452'))).toBeNull();
  expect(readBarcode(picture('ABCD'))).toBeNull();
});

test('finds nothing in a blank picture', () => {
  const blank = picture('1001');
  blank.data.fill(190);
  expect(readBarcode(blank)).toBeNull();
});
