import { useCallback, useEffect, useRef, useState } from 'react';
import { Button, Card, Container, Icon, PageHero, SectionTitle } from '../../components';
import { usePageMeta } from '../../hooks/usePageMeta';
import { reveal, useScrollReveal } from '../../hooks/useScrollReveal';
import { pages } from '../../data/seo';
import { galleryGroups, type GalleryPhoto } from '../../data/gallery';
import { img, responsive, sizeOf } from '../../data/images';
import { useLang } from '../../i18n/context';
import { T } from '../../i18n/T';
import styles from './Gallery.module.css';

/** Every photo in page order, so the viewer can step across groups. */
const allPhotos: GalleryPhoto[] = galleryGroups.flatMap((g) => g.photos);
/** Index in `allPhotos` of each group's first photo. */
const groupStart = galleryGroups.map((_, gi) => galleryGroups.slice(0, gi).reduce((n, g) => n + g.photos.length, 0));

/** Full-screen photo viewer on a native <dialog> (Esc, ← →, click outside to close). */
function Lightbox({ index, onClose, onStep }: { index: number | null; onClose: () => void; onStep: (delta: number) => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const { t } = useLang();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (index !== null && !dialog.open) dialog.showModal();
    if (index === null && dialog.open) dialog.close();
  }, [index]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') onStep(1);
      if (e.key === 'ArrowLeft') onStep(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, onStep]);

  const photo = index === null ? null : allPhotos[index];

  return (
    <dialog
      ref={ref}
      className={styles.lightbox}
      aria-label={t({ en: 'Photo viewer', ru: 'Просмотр фото' })}
      onClose={onClose}
      // A click on the backdrop lands on the <dialog> itself
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      {photo && (
        <>
          <figure className={styles.lightboxFigure}>
            <img {...responsive(photo.src, '92vw')} alt={photo.alt} className={styles.lightboxImg} />
            <figcaption className={styles.lightboxCaption}>
              {photo.alt}
              <span className={styles.lightboxCount}>
                {index! + 1} / {allPhotos.length}
              </span>
            </figcaption>
          </figure>
          <button type="button" className={[styles.lbButton, styles.lbClose].join(' ')} onClick={onClose} aria-label={t({ en: 'Close', ru: 'Закрыть' })}>
            <Icon name="close" size={22} />
          </button>
          <button type="button" className={[styles.lbButton, styles.lbPrev].join(' ')} onClick={() => onStep(-1)} aria-label={t({ en: 'Previous photo', ru: 'Предыдущее фото' })}>
            <Icon name="arrowRight" size={20} className={styles.flip} />
          </button>
          <button type="button" className={[styles.lbButton, styles.lbNext].join(' ')} onClick={() => onStep(1)} aria-label={t({ en: 'Next photo', ru: 'Следующее фото' })}>
            <Icon name="arrowRight" size={20} />
          </button>
        </>
      )}
    </dialog>
  );
}

export default function Gallery() {
  const { t } = useLang();
  usePageMeta(pages.gallery);
  const revealRef = useScrollReveal<HTMLDivElement>();
  const [open, setOpen] = useState<number | null>(null);

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (delta: number) => setOpen((i) => (i === null ? i : (i + delta + allPhotos.length) % allPhotos.length)),
    [],
  );

  return (
    <div ref={revealRef} style={{ display: 'contents' }}>
      <PageHero
        image={img.liveMusicFullHouse}
        imageAlt="A full dining room watching an acoustic duo play under the woven lanterns"
        imagePosition="50% 45%"
        shade={0.8}
        eyebrow={<T en="GALLERY" ru="ГАЛЕРЕЯ" />}
        title={<T en={<>Life at <em>Seasalt</em></>} ru={<>Жизнь в <em>Seasalt</em></>} />}
        intro={
          <T
            en="Live music nights, our guests and plates from the kitchen — a few moments from across the road from the beach."
            ru="Вечера живой музыки, наши гости и блюда с кухни — несколько моментов через дорогу от пляжа."
          />
        }
      />

      <Container className={styles.intro}>
        <nav aria-label={t({ en: 'Gallery sections', ru: 'Разделы галереи' })} className={styles.chips} {...reveal()}>
          {galleryGroups.map((g) => (
            <a key={g.id} href={`#${g.id}`} className={styles.chip}>
              {t(g.title).toUpperCase()}
            </a>
          ))}
        </nav>
      </Container>

      <Container className={styles.body}>
        {galleryGroups.map((group, gi) => {
          const start = groupStart[gi];
          return (
            <section key={group.id} id={group.id} aria-labelledby={`${group.id}-title`} className={styles.group}>
              <header className={styles.groupHead} {...reveal()}>
                <SectionTitle id={`${group.id}-title`}>{t(group.title)}</SectionTitle>
                <p className={styles.groupIntro}>{t(group.intro)}</p>
              </header>
              <ul className={styles.masonry}>
                {group.photos.map((photo, i) => {
                  const size = sizeOf(photo.src);
                  return (
                    <li key={photo.src} className={styles.item} {...reveal((i % 3) * 60)}>
                      <button
                        type="button"
                        className={styles.tile}
                        onClick={() => setOpen(start + i)}
                        aria-label={t({ en: `View larger: ${photo.alt}`, ru: `Открыть: ${photo.alt}` })}
                      >
                        <img
                          {...responsive(photo.src, '(max-width: 760px) 46vw, (max-width: 1100px) 30vw, 430px')}
                          width={size?.width}
                          height={size?.height}
                          alt={photo.alt}
                          loading="lazy"
                          decoding="async"
                          className={styles.tileImg}
                        />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}

        <Card tone="dark" pad="none" className={styles.cta} {...reveal()}>
          <div>
            <div className={styles.ctaTitle}>
              <T en="Join us for dinner" ru="Приходите на ужин" />
            </div>
            <div className={styles.ctaText}>
              <T en="Reserve a table — bookings are confirmed on WhatsApp." ru="Забронируйте столик — подтверждение в WhatsApp." />
            </div>
          </div>
          <Button to="/reservations" variant="orange" size="lg" arrow>
            <T en="RESERVE A TABLE" ru="ЗАБРОНИРОВАТЬ СТОЛИК" />
          </Button>
        </Card>
      </Container>

      <Lightbox index={open} onClose={close} onStep={step} />
    </div>
  );
}
