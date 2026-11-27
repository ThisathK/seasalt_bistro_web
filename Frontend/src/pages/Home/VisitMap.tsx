import { useState } from 'react';
import { Button } from '../../components';
import { directionsUrl, mapEmbedUrl } from '../../data/site';
import { useLang } from '../../i18n/context';
import { T } from '../../i18n/T';
import styles from './VisitMap.module.css';
import { reveal } from '../../hooks/useScrollReveal';

const PIN_COLOR = '#F0A445';

/**
 * Static-feeling Google map: the embed can't be panned (pointer-events: none),
 * and a full-card link on top opens Google Maps directions in a new tab.
 * The link overlays the iframe rather than wrapping it — an <iframe> inside
 * an <a> is invalid HTML.
 */
export function VisitMap() {
  const { t } = useLang();
  const [loaded, setLoaded] = useState(false);
  const src = mapEmbedUrl(16);

  return (
    <div className={styles.card} {...reveal(80)}>
      {src && (
        <iframe
          src={src}
          title={t({ en: 'Map showing Seasalt Bistro in Unawatuna', ru: 'Карта: Seasalt Bistro в Унаватуне' })}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          tabIndex={-1}
          onLoad={() => setLoaded(true)}
          className={[styles.map, loaded && styles.mapLoaded].filter(Boolean).join(' ')}
        />
      )}

      <a
        href={directionsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.overlay}
        aria-label={t({
          en: 'Get directions to Seasalt Bistro on Google Maps (opens in a new tab)',
          ru: 'Маршрут до Seasalt Bistro в Google Картах (откроется в новой вкладке)',
        })}
      >
        <span className={styles.marker} aria-hidden="true">
          <span className={styles.label}>Seasalt Bistro</span>
          <svg width="34" height="44" viewBox="0 0 34 44" className={styles.pin}>
            <path d="M17 43C17 43 32 27 32 16A15 15 0 0 0 2 16c0 11 15 27 15 27z" fill={PIN_COLOR} />
            <circle cx="17" cy="16" r="5.5" fill="#FFFAEA" />
          </svg>
        </span>

        <span className={styles.bay} aria-hidden="true">
          <T en="UNAWATUNA BAY" ru="ЗАЛИВ УНАВАТУНА" />
        </span>

        <Button as="span" variant="dark" size="sm" className={styles.directions}>
          <T en="GET DIRECTIONS" ru="ПРОЛОЖИТЬ МАРШРУТ" />
        </Button>
      </a>
    </div>
  );
}
