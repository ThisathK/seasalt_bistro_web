import { Link } from 'react-router-dom';
import { img } from '../data/images';
import styles from './Logo.module.css';

/** Round logo badge + "Seasalt / BISTRO" wordmark, linking home. */
export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link to="/" className={styles.logo} onClick={onClick} aria-label="Seasalt Bistro — home">
      <span className={styles.badge}>
        <img src={img.logo} alt="" className={styles.mark} />
      </span>
      <span className={styles.wordmark} aria-hidden="true">
        <span className={styles.name}>Seasalt</span>
        <span className={styles.sub}>BISTRO</span>
      </span>
    </Link>
  );
}
