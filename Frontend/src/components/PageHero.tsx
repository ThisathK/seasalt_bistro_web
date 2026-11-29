import type { ReactNode } from 'react';
import { Eyebrow, SectionTitle } from './Typography';
import { heroMobile, responsive } from '../data/images';
import styles from './PageHero.module.css';

interface PageHeroProps {
  image: string;
  imageAlt: string;
  imagePosition?: string;
  /** Small label above the title (omitted on the Home hero). */
  eyebrow?: ReactNode;
  title: ReactNode;
  intro?: ReactNode;
  /** `landing` = tall Home hero with bottom fade; `page` = shorter hero with side fade. */
  variant?: 'landing' | 'page';
  /** Extra content under the intro (buttons). */
  actions?: ReactNode;
  /** Content aligned to the bottom-right (Home signature card). */
  aside?: ReactNode;
  /** Darkness of the left-hand fade on page heroes (0–1). */
  shade?: number;
}

/** Full-bleed photo hero with rounded bottom corners. The shared Header overlays it. */
export function PageHero({
  image,
  imageAlt,
  imagePosition = '50% 50%',
  eyebrow,
  title,
  intro,
  variant = 'page',
  actions,
  aside,
  shade = 0.75,
}: PageHeroProps) {
  return (
    <section id="top" className={[styles.hero, styles[variant]].join(' ')}>
      <picture className={styles.picture}>
        {heroMobile.has(image) && <source media="(max-width: 520px)" srcSet={heroMobile.get(image)} />}
        <img
          {...responsive(image, '(max-width: 1100px) 150vw, 100vw')}
          alt={imageAlt}
          className={styles.image}
          style={{ objectPosition: imagePosition }}
          fetchPriority="high"
        />
      </picture>
      {variant === 'landing' ? (
        <div aria-hidden="true" className={styles.fadeBottom} />
      ) : (
        <div
          aria-hidden="true"
          className={styles.fadeSide}
          style={{
            background: `linear-gradient(90deg, rgba(24,15,8,${shade}) 0%, rgba(24,15,8,${shade * 0.5}) 45%, rgba(24,15,8,0.04) 80%)`,
          }}
        />
      )}
      <div aria-hidden="true" className={styles.fadeTop} />

      <div className={styles.content}>
        <div className={styles.copy}>
          {eyebrow && <Eyebrow tone="hero">{eyebrow}</Eyebrow>}
          <SectionTitle as="h1" size={variant === 'landing' ? 'hero' : 'heroPage'} accent>
            {title}
          </SectionTitle>
          {intro && <p className={styles.intro}>{intro}</p>}
          {actions && <div className={styles.actions}>{actions}</div>}
        </div>
        {aside}
      </div>
    </section>
  );
}
