// false in the server HTML and during hydration, true right after.
// Used to add purely decorative markup (marquee loop copies) only in the
// browser, so it is not sent in the HTML document.
import { useSyncExternalStore } from 'react';

const noopSubscribe = () => () => {};

export function useHydrated(): boolean {
  return useSyncExternalStore(noopSubscribe, () => true, () => false);
}
