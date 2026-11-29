import type { ReactNode } from 'react';
import styles from './Typography.module.css';

/* ---------- Eyebrow: dot + uppercase label above headings ---------- */

type EyebrowTone = 'teal' | 'onDark' | 'hero';

interface EyebrowProps {
  tone?: EyebrowTone;
  /** Render as a heading when the eyebrow is the only title a section has. */
  as?: 'div' | 'h2';
  id?: string;
  className?: string;
  children: ReactNode;
}

export function Eyebrow({ tone = 'teal', as: Tag = 'div', id, className, children }: EyebrowProps) {
  return (
    <Tag id={id} className={[styles.eyebrow, styles[`eyebrow_${tone}`], className].filter(Boolean).join(' ')}>
      <span aria-hidden="true" className={styles.dot} />
      <span>{children}</span>
    </Tag>
  );
}

/* ---------- SectionTitle: serif h1/h2 with optional <em> accent ---------- */

type TitleSize = 'hero' | 'heroPage' | 'display' | 'section';

interface SectionTitleProps {
  as?: 'h1' | 'h2';
  size?: TitleSize;
  /** Colour italic <em> fragments apricot (used on photos and dark panels). */
  accent?: boolean;
  className?: string;
  id?: string;
  children: ReactNode;
}

export function SectionTitle({ as: Tag = 'h2', size = 'section', accent, className, id, children }: SectionTitleProps) {
  return (
    <Tag id={id} className={[styles.title, styles[size], accent && styles.accent, className].filter(Boolean).join(' ')}>
      {children}
    </Tag>
  );
}

/* ---------- WaveDivider: the small teal wave under titles ---------- */

export function WaveDivider({ width = 72, className }: { width?: number; className?: string }) {
  return (
    <svg aria-hidden="true" width={width} height={(width * 14) / 72} viewBox="0 0 72 14" className={[styles.wave, className].filter(Boolean).join(' ')}>
      <path d="M1 7c6-6 12-6 18 0s12 6 18 0 12-6 18 0 12 6 16 0" fill="none" stroke="var(--color-teal)" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

/* ---------- Label: small uppercase field / meta label ---------- */

export function Label({ className, id, children }: { className?: string; id?: string; children: ReactNode }) {
  return (
    <span id={id} className={[styles.label, className].filter(Boolean).join(' ')}>
      {children}
    </span>
  );
}
