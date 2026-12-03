// components/inView.ts
// One shared IntersectionObserver for "reveal once" effects.
// Replaces framer-motion's whileInView / useInView ({ once: true,
// margin: '-50px' }) without shipping framer-motion to the page.

type Callback = () => void;

const ROOT_MARGIN = '-50px';
const callbacks = new WeakMap<Element, Callback>();
let observer: IntersectionObserver | null = null;

function getObserver(): IntersectionObserver {
  if (observer) return observer;
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const cb = callbacks.get(entry.target);
        observer!.unobserve(entry.target);
        callbacks.delete(entry.target);
        cb?.();
      }
    },
    { rootMargin: ROOT_MARGIN }
  );
  return observer;
}

/** Calls `cb` once, the first time `el` enters the viewport. Returns a cleanup. */
export function observeOnce(el: Element, cb: Callback): () => void {
  if (typeof IntersectionObserver === 'undefined') {
    cb();
    return () => {};
  }
  const io = getObserver();
  callbacks.set(el, cb);
  io.observe(el);
  return () => {
    io.unobserve(el);
    callbacks.delete(el);
  };
}
