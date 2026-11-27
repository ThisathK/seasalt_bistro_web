import type { ReactNode } from 'react';
import styles from './Badge.module.css';

export type BadgeTone = 'apricot' | 'teal' | 'orange' | 'dark' | 'butter';

/** Small uppercase pill: SIGNATURE, DAY PRICE, OUR GUESTS… */
export function Badge({ tone = 'apricot', className, children }: { tone?: BadgeTone; className?: string; children: ReactNode }) {
  return <span className={[styles.badge, styles[tone], className].filter(Boolean).join(' ')}>{children}</span>;
}
