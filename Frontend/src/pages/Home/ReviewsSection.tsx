import { useCallback, useEffect, useRef, useState } from 'react';
import { Badge, Button, Card, Eyebrow, Icon, Photo, Section, SectionTitle } from '../../components';
import { guestReviews, type GuestReview } from '../../data/home';
import { img, responsive } from '../../data/images';
import { googleReviewsUrl } from '../../data/site';
import { useLang } from '../../i18n/context';
import { T } from '../../i18n/T';
import styles from './ReviewsSection.module.css';
import { reveal } from '../../hooks/useScrollReveal';

/** Quote card for one guest review — initial avatar, stars and source, like Google Maps. */
function ReviewQuote({ review, tone }: { review: GuestReview; tone: 'apricot' | 'dark' }) {
  const { t } = useLang();
  const dark = tone === 'dark';
  return (
    <Card as="figure" tone={tone} pad="lg" className={styles.quote}>
      <div>
        <div aria-hidden="true" className={[styles.mark, dark && styles.markTeal].filter(Boolean).join(' ')}>
          “
        </div>
        <blockquote className={styles.quoteBody}>
          <p className={styles.quoteText}>{review.text}</p>
        </blockquote>
      </div>
      <figcaption className={[styles.author, dark ? styles.authorDark : styles.authorLight].join(' ')}>
        <span aria-hidden="true" className={[styles.initial, dark && styles.initialDark].filter(Boolean).join(' ')}>
          {review.author.charAt(0)}
        </span>
        <span className={styles.authorMeta}>
          <span className={styles.authorName}>{review.author}</span>
          <span className={styles.authorSource}>
            <span role="img" aria-label={t({ en: `${review.rating} out of 5 stars`, ru: `${review.rating} из 5 звёзд` })} className={styles.stars}>
              {'★'.repeat(review.rating)}
            </span>
            {review.badge ? `${review.badge} · ` : ''}
            {t({ en: `${review.source} review`, ru: `Отзыв в ${review.source}` })}
          </span>
        </span>
      </figcaption>
    </Card>
  );
}

/** Horizontal track; arrows appear only when the columns don't all fit (tablet / phone). */
function useCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState({ overflow: false, canPrev: false, canNext: false });

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const overflow = el.scrollWidth > el.clientWidth + 4;
    setState({
      overflow,
      canPrev: el.scrollLeft > 4,
      canNext: el.scrollLeft + el.clientWidth < el.scrollWidth - 4,
    });
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    el.addEventListener('scroll', update, { passive: true });
    return () => {
      ro.disconnect();
      el.removeEventListener('scroll', update);
    };
  }, [update]);

  const step = (dir: 1 | -1) => {
    const el = trackRef.current;
    const first = el?.firstElementChild as HTMLElement | null;
    if (!el || !first) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    el.scrollBy({ left: dir * (first.offsetWidth + gap), behavior: 'smooth' });
  };

  return { trackRef, ...state, prev: () => step(-1), next: () => step(1) };
}

export function ReviewsSection() {
  const { trackRef, overflow, canPrev, canNext, prev, next } = useCarousel();

  return (
    <Section id="reviews" tone="sand" pad="lg">
      <div className={styles.head} {...reveal()}>
        <div>
          <Eyebrow>
            <T en="FROM OUR TABLES" ru="ЗА НАШИМИ СТОЛАМИ" />
          </Eyebrow>
          <SectionTitle size="display">
            <T en="Guest Notes" ru="Отзывы" />
          </SectionTitle>
        </div>
        <div className={[styles.arrows, !overflow && styles.arrowsHidden].filter(Boolean).join(' ')}>
          <button type="button" aria-label="Previous review" onClick={prev} disabled={!canPrev} className={styles.prev}>
            <Icon name="arrowLeft" />
          </button>
          <button type="button" aria-label="Next review" onClick={next} disabled={!canNext} className={styles.next}>
            <Icon name="arrowRight" />
          </button>
        </div>
      </div>

      <div ref={trackRef} className={styles.track} {...reveal(80)}>
        {/* Column 1 — photo with caption */}
        <figure className={styles.feature}>
          <img {...responsive(img.guestsThumbsUp, '(max-width: 760px) 80vw, (max-width: 1100px) 42vw, 420px')} alt="A group of guests giving a thumbs up at dinner" loading="lazy" className={styles.featureImg} />
          <div aria-hidden="true" className={styles.featureFade} />
          <figcaption className={styles.featureCaption}>
            <Badge tone="teal">
              <T en="OUR GUESTS" ru="НАШИ ГОСТИ" />
            </Badge>
            <p className={styles.featureQuote}>
              <T en="Long tables, good friends, the freshest catch." ru="Длинные столы, добрые друзья, свежайший улов." />
            </p>
          </figcaption>
        </figure>

        {/* Column 2 — apricot quote + photo */}
        <div className={styles.column}>
          <ReviewQuote review={guestReviews[0]} tone="apricot" />
          <Photo src={img.guestCocktail} sizes="(max-width: 760px) 80vw, (max-width: 1100px) 42vw, 420px" alt="A guest smiling over a seafood cocktail by lantern light" className={styles.photoMid} />
        </div>

        {/* Column 3 — photo + dark quote */}
        <div className={styles.column}>
          <Photo src={img.coupleDining} sizes="(max-width: 760px) 80vw, (max-width: 1100px) 42vw, 420px" alt="A couple dining under the lanterns" position="50% 40%" className={styles.photoTop} />
          <ReviewQuote review={guestReviews[1]} tone="dark" />
        </div>
      </div>

      {/* Leave a review — opens Seasalt Bistro's Google Maps reviews in a new tab */}
      <div className={styles.reviewCta} {...reveal()}>
        <p className={styles.reviewCtaText}>
          <span className={styles.reviewCtaTitle}>
            <T en="Dined with us?" ru="Были у нас?" />
          </span>
          <T en="Tell other travellers what you thought — it means a lot to our small team." ru="Расскажите другим путешественникам о своих впечатлениях — для нашей небольшой команды это очень важно." />
        </p>
        <Button href={googleReviewsUrl} variant="dark" brand="google" hover="orange" arrow>
          <T en="WRITE A GOOGLE REVIEW" ru="НАПИСАТЬ ОТЗЫВ В GOOGLE" />
        </Button>
      </div>
    </Section>
  );
}
