import { useRef, useState } from 'react';
import { Badge, Button, Eyebrow, Icon, Photo, Section, SectionTitle } from '../../components';
import { events, type SeasaltEvent } from '../../data/events';
import { reveal } from '../../hooks/useScrollReveal';
import { useLang } from '../../i18n/context';
import { T } from '../../i18n/T';
import styles from './EventsSection.module.css';

/**
 * "Events & nights out" — a swipeable carousel of event cards (CSS scroll-snap,
 * so touch swiping and trackpads work natively). Content lives in data/events.ts.
 */
export function EventsSection() {
  const { t } = useLang();
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const slideAt = (i: number) => trackRef.current?.children[i] as HTMLElement | undefined;

  const goTo = (i: number) => {
    const track = trackRef.current;
    const slide = slideAt(Math.max(0, Math.min(events.length - 1, i)));
    if (!track || !slide) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollTo({ left: slide.offsetLeft, behavior: reduce ? 'auto' : 'smooth' });
  };

  /** The slide whose left edge is closest to the track's scroll position is the active one. */
  const onScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    let best = 0;
    for (let i = 0; i < events.length; i++) {
      const slide = slideAt(i);
      if (slide && Math.abs(slide.offsetLeft - track.scrollLeft) < Math.abs((slideAt(best)?.offsetLeft ?? 0) - track.scrollLeft)) best = i;
    }
    if (best !== active) setActive(best);
  };

  return (
    <Section id="events" pad="md" ariaLabelledby="events-title">
      <div className={styles.head} {...reveal()}>
        <div>
          <Eyebrow>
            <T en="LIVE AT SEASALT" ru="ЖИВЫЕ ВЫСТУПЛЕНИЯ" />
          </Eyebrow>
          <SectionTitle id="events-title">
            <T en={<>Events &amp; <em>nights out</em></>} ru={<>События и <em>вечера</em></>} />
          </SectionTitle>
        </div>
        <p className={styles.intro}>
          <T
            en="Dinner with a show. Join us for live performances under the lanterns — bring friends, stay late."
            ru="Ужин с представлением. Приходите на живые выступления под фонарями — с друзьями и допоздна."
          />
        </p>
      </div>

      <div className={styles.carousel} role="region" aria-roledescription="carousel" aria-label={t({ en: 'Upcoming events', ru: 'Ближайшие события' })} {...reveal(80)}>
        <div ref={trackRef} className={[styles.track, events.length === 1 && styles.single].filter(Boolean).join(' ')} onScroll={onScroll}>
          {events.map((ev, i) => (
            <EventCard key={ev.id} ev={ev} index={i} total={events.length} />
          ))}
        </div>

        {/* Arrows and dots only when there is more than one event to slide to */}
        {events.length > 1 && (
          <div className={styles.controls}>
            <div className={styles.dots}>
              {events.map((ev, i) => (
                <button
                  key={ev.id}
                  type="button"
                  className={[styles.dot, i === active && styles.dotActive].filter(Boolean).join(' ')}
                  aria-label={`${t(ev.name)} (${i + 1} / ${events.length})`}
                  aria-current={i === active ? 'true' : undefined}
                  onClick={() => goTo(i)}
                />
              ))}
            </div>
            <span className={styles.count} aria-live="polite">
              {active + 1} / {events.length} · {t(events[active].name)}
            </span>
            <div className={styles.arrows}>
              <button type="button" className={styles.arrow} aria-label={t({ en: 'Previous event', ru: 'Предыдущее событие' })} disabled={active === 0} onClick={() => goTo(active - 1)}>
                <Icon name="arrowRight" size={20} className={styles.flip} />
              </button>
              <button type="button" className={styles.arrow} aria-label={t({ en: 'Next event', ru: 'Следующее событие' })} disabled={active === events.length - 1} onClick={() => goTo(active + 1)}>
                <Icon name="arrowRight" size={20} />
              </button>
            </div>
          </div>
        )}
      </div>
    </Section>
  );
}

function EventCard({ ev, index, total }: { ev: SeasaltEvent; index: number; total: number }) {
  const { t } = useLang();
  const festive = ev.theme === 'christmas';
  const nameId = `event-${ev.id}`;

  const facts = [
    { label: { en: 'WHEN', ru: 'КОГДА' }, ...ev.when },
    { label: { en: 'SHOWTIME', ru: 'НАЧАЛО' }, ...ev.showtime },
    { label: { en: 'ENTRY', ru: 'ВХОД' }, ...ev.entry },
  ];

  return (
    <article
      className={[styles.card, festive && styles.christmas].filter(Boolean).join(' ')}
      aria-roledescription={`slide ${index + 1} / ${total}`}
      aria-labelledby={nameId}
    >
      <div className={styles.media}>
        <Photo
          src={ev.image}
          sizes="(max-width: 760px) 88vw, (max-width: 900px) 92vw, 560px"
          alt={ev.imageAlt}
          position={ev.imagePosition}
          variant="none"
          className={styles.photo}
        />
        <Badge tone="orange" className={styles.live}>
          <span aria-hidden="true" className={styles.liveDot} />
          {t(ev.tag)}
        </Badge>
      </div>

      <div className={styles.body}>
        {festive && <Snowflake className={styles.ornament} />}
        <div className={styles.kicker}>{t(ev.kicker)}</div>
        <h3 id={nameId} className={styles.name}>
          {t(ev.name)}
        </h3>
        <p className={styles.desc}>{t(ev.description)}</p>

        <dl className={styles.facts}>
          {facts.map((f) => (
            <div key={f.label.en} className={styles.fact}>
              <dt className={styles.factLabel}>{t(f.label)}</dt>
              <dd className={styles.factValue}>
                {f.label.en === 'WHEN' && ev.startDate ? <time dateTime={ev.startDate}>{t(f.main)}</time> : t(f.main)}
                <span className={styles.factSub}>{t(f.sub)}</span>
              </dd>
            </div>
          ))}
        </dl>

        <div className={styles.cta}>
          <Button
            to="/reservations"
            variant={festive ? 'cream' : 'orange'}
            size="lg"
            icon="calendar"
            glow={!festive}
            hover={festive ? 'orange' : 'teal'}
          >
            {t(ev.cta)}
          </Button>
          <span className={styles.note}>{t(ev.note)}</span>
        </div>
      </div>
    </article>
  );
}

/** Decorative six-armed snowflake for the Christmas card. */
function Snowflake({ className }: { className?: string }) {
  const arm = 'M0 0V-46M0 -30L-10 -40M0 -30L10 -40M0 -16L-8 -24M0 -16L8 -24';
  return (
    <svg aria-hidden="true" viewBox="-50 -50 100 100" className={className}>
      <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
        {[0, 60, 120, 180, 240, 300].map((r) => (
          <path key={r} d={arm} transform={`rotate(${r})`} />
        ))}
      </g>
    </svg>
  );
}
