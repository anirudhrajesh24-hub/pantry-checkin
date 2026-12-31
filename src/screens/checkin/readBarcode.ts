// Only the parts for our kind of barcode. The whole library is several times larger.
import BinaryBitmap from '@zxing/library/esm/core/BinaryBitmap';
import HybridBinarizer from '@zxing/library/esm/core/common/HybridBinarizer';
import Code128Reader from '@zxing/library/esm/core/oned/Code128Reader';
import RGBLuminanceSource from '@zxing/library/esm/core/RGBLuminanceSource';
import { isFamilyId } from '../../rules/familyId.ts';

const reader = new Code128Reader();
/** The family number in a picture, or null if there is none to read. */
export function readBarcode({ data, width, height }: ImageData): string | null {
  const gray = new Uint8ClampedArray(width * height);
  // Green alone is close enough to how light a spot looks, and quick on an old tablet.
  for (let place = 0; place < gray.length; place += 1) {
    gray[place] = data[place * 4 + 1] ?? 0;
  }
  const picture = new RGBLuminanceSource(gray, width, height);
  try {
    const bitmap = new BinaryBitmap(new HybridBinarizer(picture));
    const text = reader.decode(bitmap).getText();
    return isFamilyId(text) ? text : null;
  } catch {
    // It throws whenever a picture has no barcode, which is most of the time.
    return null;
  }
}
