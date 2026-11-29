import { Link } from 'react-router-dom';
import { Badge, Button, PageHero } from '../../components';
import { img, responsive } from '../../data/images';
import { T } from '../../i18n/T';
import styles from './HomeHero.module.css';

export function HomeHero() {
  return (
    <PageHero
      variant="landing"
      image={img.heroDiningRoom}
      imageAlt="The open-air dining room at Seasalt Bistro under woven lanterns"
      eyebrow={<T en="FRESH SEAFOOD · UNAWATUNA" ru="СВЕЖИЕ МОРЕПРОДУКТЫ · УНАВАТУНА" />}
      title={
        <T
          en={<>The ocean's finest, <em>steps from the sea</em></>}
          ru={<>Лучшее из океана — <em>в шаге от моря</em></>}
        />
      }
      intro={
        <T
          en="Fresh fish, rock lobster and crab from the morning boats — grilled just across the road from Unawatuna beach."
          ru="Свежая рыба, лобстеры и крабы с утренних лодок — на гриле, через дорогу от пляжа Унаватуны."
        />
      }
      actions={
        <>
          <Button to="/#menu" variant="orange">
            <T en="EXPLORE THE SEAFOOD" ru="МЕНЮ МОРЕПРОДУКТОВ" />
          </Button>
          <Button to="/reservations" variant="cream" icon="calendar" hover="orange">
            <T en="RESERVE A TABLE" ru="ЗАБРОНИРОВАТЬ СТОЛИК" />
          </Button>
        </>
      }
      aside={
        <Link to="/#menu" className={styles.card}>
          <span className={styles.media}>
            <img {...responsive(img.lobsterThermidor, '(max-width: 760px) 86vw, 310px')} alt="Lobster thermidor" loading="lazy" className={styles.image} />
            <Badge tone="apricot" className={styles.badge}>
              <T en="SIGNATURE" ru="ФИРМЕННОЕ" />
            </Badge>
          </span>
          <span className={styles.body}>
            <span className={styles.name}>
              <T en="Lobster Thermidor" ru="Лобстер Термидор" />
            </span>
            <span className={styles.meta}>
              <T
                en="Lobster 500g, mozzarella, garlic butter rice · LKR 12,000"
                ru="Лобстер 500 г, моцарелла, рис с чесночным маслом · 12 000 LKR"
              />
            </span>
          </span>
        </Link>
      }
    />
  );
}
