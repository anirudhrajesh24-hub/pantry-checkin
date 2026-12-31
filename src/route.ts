import { useSyncExternalStore } from 'react';

/**
 * Screens live after the # in the address, such as #families/1001. The site is one page
 * on a plain file host, and this way the browser's back button still works.
 */
export type Route = { screen: string; detail: string };

function parse(hash: string): Route {
  const [screen = '', detail = ''] = hash.replace(/^#/, '').split('/');
  return { screen, detail };
}

let lastHash = '';
let lastRoute = parse('');

function currentRoute(): Route {
  if (location.hash !== lastHash) {
    lastHash = location.hash;
    lastRoute = parse(lastHash);
  }
  return lastRoute;
}

function listen(onChange: () => void) {
  window.addEventListener('hashchange', onChange);
  return () => window.removeEventListener('hashchange', onChange);
}

export const useRoute = () => useSyncExternalStore(listen, currentRoute);

export function go(screen: string, detail = '') {
  location.hash = detail ? `${screen}/${detail}` : screen;
  window.scrollTo(0, 0);
}
