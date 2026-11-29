import { BrandIcon, Eyebrow, Label, Section } from '../../components';
import { site, socialLinks } from '../../data/site';
import { useLang } from '../../i18n/context';
import { T } from '../../i18n/T';
import { VisitMap } from './VisitMap';
import styles from './VisitSection.module.css';
import { reveal } from '../../hooks/useScrollReveal';

export function VisitSection() {
  const { t } = useLang();
  return (
    <Section id="visit" pad="xl" className={styles.visit} ariaLabelledby="visit-title">
      <div className={styles.head} {...reveal()}>
        <div>
          <Eyebrow as="h2" id="visit-title">
            <T en="VISIT US" ru="ЖДЁМ ВАС" />
          </Eyebrow>
          <a href={site.phoneHref} className={styles.phone}>
            {site.phoneDisplay}
          </a>
        </div>
        <address className={styles.info}>
          <div className={styles.infoItem}>
            <Label>
              <T en="ADDRESS" ru="АДРЕС" />
            </Label>
            <span className={styles.infoValue}>{t(site.address)}</span>
          </div>
          <div className={styles.infoItem}>
            <Label>
              <T en="HOURS" ru="ЧАСЫ РАБОТЫ" />
            </Label>
            <span className={styles.infoValue}>{t(site.hours)}</span>
          </div>
          <div className={styles.social}>
            {socialLinks.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className={styles.socialBtn}>
                <BrandIcon name={s.brand} size={26} />
              </a>
            ))}
          </div>
        </address>
      </div>

      <VisitMap />
    </Section>
  );
}
