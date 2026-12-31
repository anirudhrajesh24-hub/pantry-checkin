/**
 * Safari on an iPad or iPhone can clear a site after about 7 days without a visit.
 * Sites opened from the Home Screen are safe from that, and keep their own copy of the
 * data. `standalone` only exists on those devices, and is true on the Home Screen.
 */
export function needsHomeScreen(): boolean {
  const { standalone } = navigator as { standalone?: boolean };
  return standalone === false && navigator.maxTouchPoints > 1;
}
