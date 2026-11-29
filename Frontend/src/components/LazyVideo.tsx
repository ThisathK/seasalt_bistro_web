import { useEffect, useRef } from 'react';

interface LazyVideoProps {
  src: string;
  poster: string;
  className?: string;
}

/**
 * Muted, looping background video that downloads only when it's about to
 * scroll into view, so it never competes with the page's first paint.
 * Visitors who prefer reduced motion just see the poster frame.
 */
export function LazyVideo({ src, poster, className }: LazyVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const start = () => {
      el.src = src;
      el.play().catch(() => {
        /* autoplay blocked (e.g. low-power mode) — the poster stays */
      });
    };
    if (!('IntersectionObserver' in window)) {
      start();
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          observer.disconnect();
          start();
        }
      },
      { rootMargin: '300px 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [src]);

  return <video ref={ref} className={className} muted loop playsInline aria-hidden="true" poster={poster} preload="none" />;
}
