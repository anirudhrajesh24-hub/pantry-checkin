import { registerSW } from 'virtual:pwa-register';

/**
 * Saves the site on this device so it opens without internet. A new version is only
 * noted here. It takes over the next time the site opens, or when someone asks.
 */
let ready = false;
const listeners = new Set<() => void>();

const startNewVersion = registerSW({
  onNeedRefresh() {
    ready = true;
    for (const tell of listeners) tell();
  },
});

export const updates = {
  isReady: () => ready,
  listen: (tell: () => void) => {
    listeners.add(tell);
    return () => void listeners.delete(tell);
  },
  /** Reloads the page with the new version. Only ever called from Settings. */
  start: () => startNewVersion(true),
};
