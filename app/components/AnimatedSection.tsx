'use client';

// Scroll-reveal wrappers. Same look as the previous framer-motion version
// (opacity 0 -> 1, translateY 30px -> 0, ease [0.21, 0.47, 0.32, 0.98],
// FadeIn 0.7s + delay, FadeInItem 0.6s, staggerChildren 0.15s, viewport
// once with a -50px margin), but done with one shared IntersectionObserver
// and CSS transitions on the compositor: no framer-motion in the bundle and
// no per-frame JS.

import { ReactNode, useEffect, useRef } from 'react';
import { observeOnce } from './inView';

const EASE = 'cubic-bezier(0.21,0.47,0.32,0.98)';
const STAGGER_S = 0.15;

// React 19 hoists and dedupes <style href precedence>: emitted once per page.
const REVEAL_CSS = `
[data-fade]:not([data-shown]),[data-fade-stagger] [data-fade-item]:not([data-shown]){opacity:0;transform:translateY(30px)}
[data-fade][data-shown]{transition:opacity .7s ${EASE},transform .7s ${EASE};transition-delay:var(--fade-delay,0s)}
[data-fade-item][data-shown]{transition:opacity .6s ${EASE},transform .6s ${EASE};transition-delay:var(--fade-delay,0s)}
`;

function RevealStyle() {
  return (
    <style href="reveal-css" precedence="default">
      {REVEAL_CSS}
    </style>
  );
}

function show(el: HTMLElement) {
  el.setAttribute('data-shown', '');
}

export function FadeIn({ children, delay = 0, className = "" }: { children: ReactNode, delay?: number, className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return observeOnce(el, () => show(el));
  }, []);

  return (
    <>
      <RevealStyle />
      <div
        ref={ref}
        data-fade=""
        className={className}
        style={delay ? ({ '--fade-delay': `${delay}s` } as React.CSSProperties) : undefined}
      >
        {children}
      </div>
    </>
  );
}

/** Items that belong to this stagger container (not to a nested one), in DOM order. */
function ownItems(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>('[data-fade-item]')).filter(
    (el) => el.parentElement?.closest('[data-fade-stagger]') === container
  );
}

export function FadeInStagger({ children, className = "" }: { children: ReactNode, className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return observeOnce(el, () => {
      show(el);
      ownItems(el).forEach((item, i) => {
        item.style.setProperty('--fade-delay', `${(i * STAGGER_S).toFixed(2)}s`);
        show(item);
      });
    });
  }, []);

  return (
    <>
      <RevealStyle />
      <div ref={ref} data-fade-stagger="" className={className}>
        {children}
      </div>
    </>
  );
}

export function FadeInItem({ children, className = "" }: { children: ReactNode, className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  // Item mounted after its container was revealed (e.g. a list that grows):
  // animate it in on the next frame, as framer-motion did.
  useEffect(() => {
    const el = ref.current;
    if (!el || el.hasAttribute('data-shown')) return;
    const container = el.parentElement?.closest('[data-fade-stagger]');
    if (!container?.hasAttribute('data-shown')) return;
    const frame = requestAnimationFrame(() => show(el));
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div ref={ref} data-fade-item="" className={className}>
      {children}
    </div>
  );
}
