import type { CSSProperties, ReactNode } from 'react';
import styles from './Section.module.css';

/* ---------- Container: max-width + page gutter ---------- */

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={[styles.container, className].filter(Boolean).join(' ')}>{children}</div>;
}

/* ---------- Section: vertical rhythm + optional rounded panel ---------- */

type Tone = 'plain' | 'sand' | 'butter' | 'dark';
type Pad = 'none' | 'md' | 'lg' | 'xl';

interface SectionProps {
  id?: string;
  /** `plain` sits on the page; other tones render an inset rounded panel. */
  tone?: Tone;
  /** Vertical padding of the inner container (md 120 / lg 140 / xl 160, all 88 on mobile). */
  pad?: Pad;
  /** Absolutely-positioned layers (photo, video, gradient) drawn behind the content. */
  background?: ReactNode;
  className?: string;
  innerClassName?: string;
  style?: CSSProperties;
  ariaLabelledby?: string;
  children: ReactNode;
}

export function Section({
  id,
  tone = 'plain',
  pad = 'lg',
  background,
  className,
  innerClassName,
  style,
  ariaLabelledby,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledby}
      style={style}
      className={[styles.section, tone !== 'plain' && styles.panel, styles[tone], className].filter(Boolean).join(' ')}
    >
      {background}
      <div
        className={[styles.container, styles.inner, pad !== 'none' && styles[`pad_${pad}`], innerClassName].filter(Boolean).join(' ')}
      >
        {children}
      </div>
    </section>
  );
}
