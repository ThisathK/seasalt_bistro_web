import { useSyncExternalStore, type CSSProperties } from 'react';
import styles from './Snowfall.module.css';

/**
 * Light snowfall over the home page during the Christmas season.
 * Purely decorative: no pointer events, hidden from screen readers, and off
 * for visitors who prefer reduced motion (see the CSS).
 */

/** Season window, inclusive: 15 Dec – 31 Dec (months are 1-based). */
const SEASON = { start: { month: 12, day: 15 }, end: { month: 12, day: 31 } };

function isSnowSeason(): boolean {
  const now = new Date();
  const md = (now.getMonth() + 1) * 100 + now.getDate();
  const start = SEASON.start.month * 100 + SEASON.start.day;
  const end = SEASON.end.month * 100 + SEASON.end.day;
  // A window like 15 Dec – 6 Jan wraps over New Year; 15 Dec – 31 Dec doesn't.
  return start <= end ? md >= start && md <= end : md >= start || md <= end;
}

const noSubscribe = () => () => {};

/** Fixed pseudo-random layout so the flakes look scattered but never change between renders. */
function seeded(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

const FLAKE_COUNT = 36;
const rand = seeded(1224);
const flakes = Array.from({ length: FLAKE_COUNT }, () => {
  const size = 2 + rand() * 3.5; // 2–5.5px
  return {
    '--x': `${(rand() * 100).toFixed(2)}vw`,
    '--size': `${size.toFixed(1)}px`,
    '--opacity': (0.35 + rand() * 0.45).toFixed(2),
    '--fall': `${(14 + rand() * 14).toFixed(1)}s`, // slow: 14–28s top to bottom
    '--delay': `${(-rand() * 28).toFixed(1)}s`, // negative: already mid-fall on load
    '--sway': `${(12 + rand() * 26).toFixed(0)}px`,
    '--sway-dur': `${(3.5 + rand() * 3).toFixed(1)}s`,
  } as CSSProperties;
});

export function Snowfall() {
  // Client-only (server snapshot false), so the prerendered HTML never contains it.
  const active = useSyncExternalStore(noSubscribe, isSnowSeason, () => false);
  if (!active) return null;

  return (
    <div aria-hidden="true" className={styles.snow}>
      {flakes.map((style, i) => (
        <span key={i} className={styles.flake} style={style}>
          <span className={styles.dot} />
        </span>
      ))}
    </div>
  );
}
