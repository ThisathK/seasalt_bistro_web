import type { ReactNode } from 'react';
import styles from './PriceRow.module.css';

interface PriceRowProps {
  name: ReactNode;
  price: ReactNode;
  description?: ReactNode;
  /** `light` on cream cards, `dark` on ink cards. */
  tone?: 'light' | 'dark';
  /** `serif` (Home coffee/breakfast), `sans` (Menu page) or `day` (DAY PRICE label). */
  priceStyle?: 'serif' | 'sans' | 'day';
  /** Bold item names (Menu page). */
  strong?: boolean;
}

/** Name ········· price — with an optional description line underneath. */
export function PriceRow({ name, price, description, tone = 'light', priceStyle = 'serif', strong }: PriceRowProps) {
  return (
    <div className={[styles.item, styles[tone]].join(' ')}>
      <div className={styles.row}>
        <span className={strong ? styles.nameStrong : styles.name}>{name}</span>
        <span aria-hidden="true" className={styles.leader} />
        <span className={[styles.price, styles[`price_${priceStyle}`]].join(' ')}>{price}</span>
      </div>
      {description && <div className={styles.desc}>{description}</div>}
    </div>
  );
}
