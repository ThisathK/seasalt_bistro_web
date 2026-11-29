import { site } from '../data/site';
import { T } from '../i18n/T';
import { BrandIcon } from './BrandIcon';
import { Icon } from './Icon';
import styles from './DeliveryButtons.module.css';

interface DeliveryButtonsProps {
  /** `md` = 52px (Home), `lg` = 58px (Menu delivery panel). */
  size?: 'md' | 'lg';
  className?: string;
}

/** Uber Eats + PickMe Food pills. */
export function DeliveryButtons({ size = 'md', className }: DeliveryButtonsProps) {
  const cls = (brand: string) => [styles.button, styles[brand], styles[size]].join(' ');
  return (
    <div className={[styles.group, className].filter(Boolean).join(' ')}>
      <a href={site.delivery.uberEats} target="_blank" rel="noopener noreferrer" aria-label="Order on Uber Eats" className={cls('uber')}>
        <Icon name="bag" size={18} className={styles.uberIcon} />
        <span>
          <T en="Order on" ru="Заказать в" /> <strong>Uber</strong> <strong className={styles.uberEats}>Eats</strong>
        </span>
      </a>
      <a href={site.delivery.pickMe} target="_blank" rel="noopener noreferrer" aria-label="Order on PickMe Food" className={cls('pickme')}>
        <BrandIcon name="pickme" size={22} />
        <span>
          <T en="Order on" ru="Заказать в" /> <strong className={styles.pickmeName}>PickMe Food</strong>
        </span>
      </a>
    </div>
  );
}
