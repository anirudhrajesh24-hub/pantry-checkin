import { code128, drawingSVG } from 'bwip-js/browser';
import { useMemo } from 'react';

/** A Code 128 barcode, which nearly every USB scanner can read without any setup. */
export function Barcode({ text }: { text: string }) {
  const picture = useMemo(() => {
    const svg = code128({ bcid: 'code128', text, height: 10, scale: 2 }, drawingSVG());
    return `data:image/svg+xml,${encodeURIComponent(svg)}`;
  }, [text]);
  return <img className="barcode" src={picture} alt={text} />;
}
