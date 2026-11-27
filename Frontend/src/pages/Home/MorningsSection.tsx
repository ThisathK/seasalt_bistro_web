import { Button, Card, DeliveryButtons, Eyebrow, Icon, Photo, PriceRow, Section, SectionTitle } from '../../components';
import type { IconName } from '../../components/Icon';
import { breakfast, coffee, type SimplePrice } from '../../data/home';
import { img, video } from '../../data/images';
import { useLang } from '../../i18n/context';
import { T } from '../../i18n/T';
import styles from './MorningsSection.module.css';
import { reveal } from '../../hooks/useScrollReveal';
import { site } from '../../data/site';

const perks: { icon: IconName; en: string; ru: string }[] = [
  { icon: 'clock', en: 'READY IN MINUTES', ru: 'ГОТОВО ЗА МИНУТЫ' },
  { icon: 'takeaway', en: 'TAKEAWAY', ru: 'С СОБОЙ' },
  { icon: 'waves', en: 'STEPS FROM THE BEACH', ru: 'В ШАГЕ ОТ ПЛЯЖА' },
];

interface MenuCardProps {
  tone: 'cream' | 'dark';
  icon: IconName;
  title: { en: string; ru: string };
  image: string;
  imageAlt: string;
  items: SimplePrice[];
}

function MorningCard({ tone, icon, title, image, imageAlt, items }: MenuCardProps) {
  const { t } = useLang();
  return (
    <Card tone={tone} pad="lg" className={styles.card}>
      <Photo src={image} alt={imageAlt} position="50% 55%" variant="soft" className={styles.cardImg} />
      <div className={styles.cardHead}>
        <span aria-hidden="true" className={[styles.cardIcon, styles[`cardIcon_${tone}`]].join(' ')}>
          <Icon name={icon} size={24} />
        </span>
        <h3 className={styles.cardTitle}>{t(title)}</h3>
      </div>
      <div className={styles.cardList}>
        {items.map((it) => (
          <PriceRow key={it.name.en} name={t(it.name)} price={it.price} tone={tone === 'dark' ? 'dark' : 'light'} />
        ))}
      </div>
    </Card>
  );
}

/** Same hours the reservation form uses (site.service), e.g. "08:00 – 11:00". */
const breakfastHours = `${site.service.breakfast.from} – ${site.service.breakfast.servedUntil}`;

export function MorningsSection() {
  return (
    <Section
      id="mornings"
      tone="butter"
      pad="md"
      className={styles.mornings}
      innerClassName={styles.layout}
      background={
        <>
          <video
            className={styles.video}
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
            poster={img.oceanPoster}
            src={video.oceanLoop}
            preload="metadata"
          />
          <div aria-hidden="true" className={styles.videoFade} />
        </>
      }
    >
      <div className={styles.copy} {...reveal()}>
        <Eyebrow>
          <T en={`MORNINGS · ${breakfastHours}`} ru={`ПО УТРАМ · ${breakfastHours}`} />
        </Eyebrow>
        <SectionTitle>
          <T en={<>Coffee &amp; a bite, <em>on your way</em></>} ru={<>Кофе и завтрак <em>по пути</em></>} />
        </SectionTitle>
        <p className={styles.lead}>
          <T
            en="Heading to the beach, the bus or further down the coast? Drop in for a fresh cup and a simple breakfast — sit for a few minutes under the lanterns, or take it with you."
            ru="Едете на пляж, на автобус или дальше по побережью? Загляните на чашку свежего кофе и простой завтрак — посидите пару минут под фонарями или возьмите с собой."
          />
        </p>

        <ul className={styles.perks}>
          {perks.map((p) => (
            <li key={p.en} className={styles.perk}>
              <Icon name={p.icon} size={14} className={styles.perkIcon} />
              <T en={p.en} ru={p.ru} />
            </li>
          ))}
        </ul>

        <div className={styles.ctaBlock}>
          <Button to="/reservations#groups" variant="orange" size="lg" icon="bus" arrow glow>
            <T en="GROUP & COACH RESERVATIONS" ru="БРОНЬ ДЛЯ ГРУПП И АВТОБУСОВ" />
          </Button>
          <span className={styles.ctaNote}>
            <T en="Travelling with a tour group? Book ahead for 15–40+ guests." ru="Путешествуете с группой? Забронируйте заранее на 15–40+ гостей." />
          </span>
          <div className={styles.delivery}>
            <span className={styles.deliveryLabel}>
              <T en="OR GET IT DELIVERED" ru="ИЛИ ЗАКАЖИТЕ ДОСТАВКУ" />
            </span>
            <DeliveryButtons />
          </div>
        </div>
      </div>

      <div className={styles.cards} {...reveal(120)}>
        <MorningCard
          tone="cream"
          icon="coffee"
          title={{ en: 'Coffee', ru: 'Кофе' }}
          image={img.flatWhite}
          imageAlt="Flat white with latte art"
          items={coffee}
        />
        <MorningCard
          tone="dark"
          icon="plate"
          title={{ en: 'Breakfast', ru: 'Завтрак' }}
          image={img.avocadoToast}
          imageAlt="Avocado toast with poached eggs"
          items={breakfast}
        />
        <p className={styles.footnote}>
          <T
            en="Prices in LKR · Plus hazelnut, vanilla and caramel lattes — see the full menu. All prices subject to a 10% service charge."
            ru="Цены в LKR · Также латте с фундуком, ванилью и карамелью — смотрите полное меню. Ко всем ценам добавляется 10% за обслуживание."
          />
        </p>
      </div>
    </Section>
  );
}
