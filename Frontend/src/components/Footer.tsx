import { Link } from 'react-router-dom';
import { footerNav, site, socialLinks } from '../data/site';
import { BrandIcon } from './BrandIcon';
import { useLang } from '../i18n/context';
import { T } from '../i18n/T';
import styles from './Footer.module.css';

export function Footer() {
  const { t } = useLang();
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <div className={styles.wordmark}>
              Seasalt <em>Bistro</em>
            </div>
            <div className={styles.tagline}>
              <T en="Seafood steps from Unawatuna beach, Sri Lanka" ru="Морепродукты в шаге от пляжа Унаватуны, Шри-Ланка" />
            </div>
            <address className={styles.contact}>
              <span>{t(site.address)}</span>
              <span>{t(site.hours)}</span>
              <a href={site.phoneHref} className={styles.link}>
                {site.phoneDisplay}
              </a>
            </address>
          </div>
          <nav aria-label="Footer" className={styles.nav}>
            {footerNav.map((item) => (
              <Link key={item.to} to={item.to} className={styles.link}>
                {t(item.label)}
              </Link>
            ))}
          </nav>
        </div>

        <div className={styles.bottom}>
          <span>
            © 2026 Seasalt Bistro. <T en="All rights reserved." ru="Все права защищены." />
          </span>
          <div className={styles.social}>
            {socialLinks.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className={[styles.link, styles.socialLink].join(' ')}>
                <BrandIcon name={s.brand} size={18} />
                {s.label.toUpperCase()}
              </a>
            ))}
          </div>
        </div>

        <p className={styles.credit}>
          <T en="DEVELOPED BY STIR · © 2026" ru="РАЗРАБОТКА: STIR · © 2026" />
        </p>
      </div>
    </footer>
  );
}
