import { img, responsive } from '../../data/images';
import { T } from '../../i18n/T';
import styles from './PillarsBand.module.css';
import { reveal } from '../../hooks/useScrollReveal';

const pillars = [
  { kicker: { en: 'FROM THE BOATS', ru: 'С ЛОДОК' }, title: { en: 'Daily catch', ru: 'Свежий улов' } },
  { kicker: { en: 'OUR SPECIALITY', ru: 'НАША ГОРДОСТЬ' }, title: { en: 'Lobster & crab', ru: 'Лобстеры и крабы' } },
  { kicker: { en: 'AT GOLDEN HOUR', ru: 'НА ЗАКАТЕ' }, title: { en: 'Sunset by the sea', ru: 'Закат у моря' } },
];

/** Full-bleed dark photo band with the three brand pillars. */
export function PillarsBand() {
  return (
    <section className={styles.section} aria-label="What we're about">
      <div className={styles.band}>
        <img {...responsive(img.glazedLobster, '100vw')} alt="" aria-hidden="true" loading="lazy" className={styles.bg} />
        <div className={styles.grid}>
          {pillars.map((p, i) => (
            <div key={p.title.en} className={styles.pillar} {...reveal(i * 120)}>
              <span className={styles.kicker}>
                <T {...p.kicker} />
              </span>
              <span className={styles.title}>
                <T {...p.title} />
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
