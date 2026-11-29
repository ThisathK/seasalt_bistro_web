import { Badge, Button, Eyebrow, Photo, Section, SectionTitle } from '../../components';
import { featuredEvent } from '../../data/events';
import { img } from '../../data/images';
import { reveal } from '../../hooks/useScrollReveal';
import { useLang } from '../../i18n/context';
import { T } from '../../i18n/T';
import styles from './EventsSection.module.css';

/** "Events & nights out" — the featured live performance. Content lives in data/events.ts. */
export function EventsSection() {
  const { t } = useLang();
  const ev = featuredEvent;

  const facts = [
    { label: { en: 'WHEN', ru: 'КОГДА' }, ...ev.when },
    { label: { en: 'SHOWTIME', ru: 'НАЧАЛО' }, ...ev.showtime },
    { label: { en: 'ENTRY', ru: 'ВХОД' }, ...ev.entry },
  ];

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

      <article className={styles.card} aria-labelledby="event-name" {...reveal(80)}>
        <div className={styles.media}>
          <Photo
            src={img.devilDance}
            sizes="(max-width: 900px) 92vw, 560px"
            alt="A Sri Lankan devil dancer in a carved cobra mask beside a drummer in traditional dress"
            position="50% 30%"
            variant="none"
            className={styles.photo}
          />
          <Badge tone="orange" className={styles.live}>
            <span aria-hidden="true" className={styles.liveDot} />
            <T en="LIVE PERFORMANCE" ru="ЖИВОЕ ВЫСТУПЛЕНИЕ" />
          </Badge>
        </div>

        <div className={styles.body}>
          <div className={styles.kicker}>
            <T en="FEATURED EVENT" ru="ГЛАВНОЕ СОБЫТИЕ" />
          </div>
          <h3 id="event-name" className={styles.name}>
            {t(ev.name)}
          </h3>
          <p className={styles.desc}>{t(ev.description)}</p>

          <dl className={styles.facts}>
            {facts.map((f) => (
              <div key={f.label.en} className={styles.fact}>
                <dt className={styles.factLabel}>{t(f.label)}</dt>
                <dd className={styles.factValue}>
                  {f.label.en === 'WHEN' ? <time dateTime={ev.startDate}>{t(f.main)}</time> : t(f.main)}
                  <span className={styles.factSub}>{t(f.sub)}</span>
                </dd>
              </div>
            ))}
          </dl>

          <div className={styles.cta}>
            <Button to="/reservations" variant="orange" size="lg" icon="calendar" glow hover="teal">
              <T en="BOOK A TABLE FOR THE SHOW" ru="ЗАБРОНИРОВАТЬ СТОЛИК НА ШОУ" />
            </Button>
            <span className={styles.note}>
              <T en="Front tables go first — book early." ru="Первые ряды разбирают быстро — бронируйте заранее." />
            </span>
          </div>
        </div>
      </article>
    </Section>
  );
}
