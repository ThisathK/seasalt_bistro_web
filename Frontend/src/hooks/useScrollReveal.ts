import { useEffect, useRef, type CSSProperties } from 'react';

/**
 * Fade-and-rise blocks marked with `data-reveal` as they scroll into view.
 * Attach the returned ref to a wrapper; only its descendants are animated.
 *
 * The hidden starting state is applied only once this hook runs (via the
 * `reveal-scope` class), so content is never stuck invisible if JS fails —
 * and it's skipped entirely for visitors who prefer reduced motion.
 */
export function useScrollReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (!('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const targets = root.querySelectorAll<HTMLElement>('[data-reveal]');
    root.classList.add('reveal-scope');

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target); // animate once
        }
      },
      // Trigger when the block's top passes ~88% of the viewport height
      { rootMargin: '0px 0px -12% 0px', threshold: 0 },
    );

    targets.forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      root.classList.remove('reveal-scope');
    };
  }, []);

  return ref;
}

/** Props that mark an element for reveal, with an optional stagger delay in ms. */
export function reveal(delayMs = 0): { 'data-reveal': true; style?: CSSProperties } {
  return delayMs
    ? { 'data-reveal': true, style: { '--reveal-delay': `${delayMs}ms` } as CSSProperties }
    : { 'data-reveal': true };
}
