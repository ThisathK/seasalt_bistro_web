import type { CSSProperties, ElementType, ReactNode } from 'react';
import styles from './Card.module.css';

type CardTone = 'cream' | 'dark' | 'apricot' | 'butter' | 'sand';
type CardPad = 'none' | 'md' | 'lg' | 'xl';

interface CardProps {
  as?: ElementType;
  tone?: CardTone;
  /** md 32 / lg 36 / xl 44 — padding shrinks on phones. */
  pad?: CardPad;
  /** Use the smaller 16px radius (Reservations form cards). */
  square?: boolean;
  className?: string;
  id?: string;
  style?: CSSProperties;
  /** Scroll-reveal marker — pass via `{...reveal()}` from hooks/useScrollReveal. */
  'data-reveal'?: boolean;
  children: ReactNode;
}

/** Rounded, shadowed surface — menu categories, coffee/breakfast cards, quotes, forms. */
export function Card({ as: Tag = 'div', tone = 'cream', pad = 'lg', square, className, children, ...rest }: CardProps) {
  return (
    <Tag
      {...rest}
      className={[styles.card, styles[tone], pad !== 'none' && styles[`pad_${pad}`], square && styles.square, className]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </Tag>
  );
}
