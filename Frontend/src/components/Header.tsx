import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { headerNav } from '../data/site';
import { useLang } from '../i18n/context';
import { T } from '../i18n/T';
import { Button } from './Button';
import { Icon } from './Icon';
import { LanguageToggle } from './LanguageToggle';
import { Logo } from './Logo';
import styles from './Header.module.css';

/** Transparent header laid over each page's hero photo. */
export function Header() {
  const { pathname } = useLocation();
  const { t } = useLang();
  const [open, setOpen] = useState(false);

  const isHome = pathname === '/';
  const isReservations = pathname === '/reservations';
  const isMenu = pathname === '/menu';

  // Lock page scroll and listen for Escape while the drawer is open.
  // (Every drawer link closes it on click, so navigation never leaves it open.)
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const reserveLabel = <T en="RESERVE A TABLE" ru="ЗАБРОНИРОВАТЬ" />;

  return (
    <header className={styles.header}>
      <div className={styles.bar}>
        <Logo />

        <nav aria-label="Main" className={styles.nav}>
          {headerNav.map((item) => {
            const current = item.to === pathname;
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={current ? 'page' : undefined}
                className={[styles.navLink, current && styles.current].filter(Boolean).join(' ')}
              >
                {t(item.label)}
              </Link>
            );
          })}
        </nav>

        <div className={styles.actions}>
          <LanguageToggle />
          <Button
            to={isReservations ? '/reservations#table' : '/reservations'}
            ariaCurrent={isReservations ? 'page' : undefined}
            variant={isHome ? 'cream' : isMenu ? 'white' : 'orange'}
            hover={isHome || isMenu ? 'orange' : undefined}
            size="sm"
            className={styles.reserve}
          >
            {reserveLabel}
          </Button>
          <button
            type="button"
            className={styles.burger}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name="menu" size={24} />
          </button>
        </div>
      </div>

      {/* ---------- Mobile / tablet drawer ---------- */}
      <div
        id="mobile-menu"
        className={[styles.drawer, open && styles.drawerOpen].filter(Boolean).join(' ')}
        aria-hidden={!open}
        inert={!open}
      >
        <div className={styles.drawerTop}>
          <Logo onClick={() => setOpen(false)} />
          <button type="button" className={styles.burger} aria-label="Close menu" onClick={() => setOpen(false)}>
            <Icon name="close" size={24} />
          </button>
        </div>
        <nav aria-label="Mobile" className={styles.drawerNav}>
          <Link to="/" className={styles.drawerLink} onClick={() => setOpen(false)}>
            <T en="Home" ru="Главная" />
          </Link>
          {headerNav.map((item) => (
            <Link key={item.to} to={item.to} className={styles.drawerLink} onClick={() => setOpen(false)}>
              {t(item.label).toLowerCase()}
            </Link>
          ))}
        </nav>
        <div className={styles.drawerFoot}>
          <LanguageToggle />
          <Button to="/reservations" variant="orange" size="md" icon="calendar" onClick={() => setOpen(false)}>
            {reserveLabel}
          </Button>
        </div>
      </div>
    </header>
  );
}
