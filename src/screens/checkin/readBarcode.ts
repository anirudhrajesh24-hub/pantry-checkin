// Only the parts for our kind of barcode. The whole library is several times larger.
import BinaryBitmap from '@zxing/library/esm/core/BinaryBitmap';
import HybridBinarizer from '@zxing/library/esm/core/common/HybridBinarizer';
import DecodeHintType from '@zxing/library/esm/core/DecodeHintType';
import Code128Reader from '@zxing/library/esm/core/oned/Code128Reader';
import RGBLuminanceSource from '@zxing/library/esm/core/RGBLuminanceSource';
import { isFamilyId } from '../../rules/familyId.ts';

const reader = new Code128Reader();
/** Looks at more lines of the picture, for a card that is not held quite straight. */
const HINTS = new Map([[DecodeHintType.TRY_HARDER, true]]);

/** The family number in a picture, or null if there is none to read. */
export function readBarcode({ data, width, height }: ImageData): string | null {
  const gray = new Uint8ClampedArray(width * height);
  for (let place = 0; place < gray.length; place += 1) {
    const [red = 0, green = 0, blue = 0] = data.subarray(place * 4, place * 4 + 3);
    gray[place] = (red + green * 2 + blue) / 4;
  }
  const picture = new RGBLuminanceSource(gray, width, height);
  try {
    const bitmap = new BinaryBitmap(new HybridBinarizer(picture));
    const text = reader.decode(bitmap, HINTS).getText();
    return isFamilyId(text) ? text : null;
  } catch {
    // It throws whenever a picture has no barcode, which is most of the time.
    return null;
  }
}
