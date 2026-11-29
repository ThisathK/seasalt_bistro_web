import { Link } from 'react-router-dom';
import { Badge, Button, Card, Container, DeliveryButtons, Icon, PageHero, PriceRow } from '../../components';
import { usePageMeta } from '../../hooks/usePageMeta';
import { pages } from '../../data/seo';
import { img, responsive } from '../../data/images';
import { menuCategories, type MenuCategory } from '../../data/menu';
import { useLang } from '../../i18n/context';
import { T } from '../../i18n/T';
import styles from './Menu.module.css';
import { reveal, useScrollReveal } from '../../hooks/useScrollReveal';

function CategoryCard({ category }: { category: MenuCategory }) {
  const { t } = useLang();
  return (
    <Card as="article" id={category.id} tone="cream" pad="lg" className={styles.category} {...reveal()}>
      {category.image ? (
        <img
          {...responsive(category.image.src, '(max-width: 760px) 80vw, (max-width: 1100px) 82vw, 580px')}
          alt={category.image.alt}
          loading="lazy"
          className={styles.categoryImg}
          style={{ objectPosition: category.image.position }}
        />
      ) : (
        <div role="img" aria-label={`Image placeholder for ${category.title.en}`} className={styles.categoryPlaceholder}>
          <Icon name="image" size={30} />
          <span>
            <T en="PHOTO · " ru="ФОТО · " />
            {t(category.title).toUpperCase()}
          </span>
        </div>
      )}

      <header className={styles.categoryHead}>
        <h2 className={styles.categoryTitle}>{t(category.title)}</h2>
        {category.note && <Badge tone="butter">{t(category.note).toUpperCase()}</Badge>}
      </header>

      <ul className={styles.items}>
        {category.items.map((item) => (
          <li key={item.name} className={styles.item}>
            <PriceRow
              strong
              name={item.name}
              description={item.description}
              priceStyle={item.price === 'DAY' ? 'day' : 'sans'}
              price={item.price === 'DAY' ? <T en="DAY PRICE" ru="ЦЕНА ДНЯ" /> : item.price}
            />
          </li>
        ))}
      </ul>

      {category.extras && <p className={styles.extras}>{category.extras}</p>}
    </Card>
  );
}

export default function Menu() {
  const { t } = useLang();
  usePageMeta(pages.menu);
  const revealRef = useScrollReveal<HTMLDivElement>();

  return (
    // display: contents — the wrapper only scopes the scroll reveal, it adds no box
    <div ref={revealRef} style={{ display: 'contents' }}>
      <PageHero
        image={img.glazedLobster}
        imageAlt="Glazed lobster with sweetcorn and herbs"
        shade={0.78}
        eyebrow={<T en="FOOD & DRINK" ru="ЕДА И НАПИТКИ" />}
        title={<T en={<>The <em>Menu</em></>} ru={<em>Меню</em>} />}
        intro={
          <T
            en="From the morning catch to wood-oven bread — breakfast, seafood, Sri Lankan curries and more."
            ru="От утреннего улова до хлеба из дровяной печи — завтраки, морепродукты, шри-ланкийские карри и многое другое."
          />
        }
      />

      {/* ---------- Category nav + delivery ---------- */}
      <Container className={styles.intro}>
        <nav aria-label="Menu categories" className={styles.chips} {...reveal()}>
          {menuCategories.map((c) => (
            <a key={c.id} href={`#${c.id}`} className={styles.chip}>
              {t(c.title).toUpperCase()}
            </a>
          ))}
        </nav>
        <p className={styles.priceNote}>
          <T
            en="All prices in Sri Lankan rupees (LKR) and subject to a 10% service charge."
            ru="Все цены в шри-ланкийских рупиях (LKR); добавляется 10% за обслуживание."
          />
        </p>

        <div className={styles.delivery} {...reveal(80)}>
          <div className={styles.deliveryKicker}>
            <T en="STAYING IN?" ru="ОСТАЁТЕСЬ ДОМА?" />
          </div>
          <h2 className={styles.deliveryTitle}>
            <T en="Order for delivery" ru="Закажите доставку" />
          </h2>
          <p className={styles.deliveryText}>
            <T
              en="Get your Seasalt favourites delivered through Uber Eats or PickMe Food."
              ru="Любимые блюда Seasalt с доставкой через Uber Eats или PickMe Food."
            />
          </p>
          <DeliveryButtons size="lg" className={styles.deliveryButtons} />
        </div>
      </Container>

      {/* ---------- Highlights ---------- */}
      <Container className={styles.highlights}>
        <Link to="/#canoe" className={styles.canoe} {...reveal()}>
          <img {...responsive(img.canoeFish, '(max-width: 760px) 92vw, (max-width: 1100px) 44vw, 660px')} alt="Fresh fish on ice in the seafood canoe" loading="lazy" className={styles.canoeImg} />
          <div aria-hidden="true" className={styles.canoeFade} />
          <div className={styles.highlightBody}>
            <Badge tone="orange">
              <T en="DAY PRICE" ru="ЦЕНА ДНЯ" />
            </Badge>
            <span className={styles.highlightTitle}>
              <T en="The Seafood Canoe" ru="Рыбное каноэ" />
            </span>
            <span className={styles.canoeText}>
              <T
                en="Choose your own fish from the day's catch — priced by the morning's market."
                ru="Выберите рыбу из улова дня — цена зависит от утреннего рынка."
              />
            </span>
          </div>
        </Link>

        <div className={styles.sizzler} {...reveal(120)}>
          <img {...responsive(img.crabPrawnPlatter, '(max-width: 760px) 92vw, (max-width: 1100px) 18vw, 270px')} alt="" aria-hidden="true" loading="lazy" className={styles.sizzlerImg} />
          <div className={[styles.highlightBody, styles.sizzlerBody].join(' ')}>
            <Badge tone="dark">SEA SALT SPECIAL</Badge>
            <span className={styles.highlightTitle}>
              <T en="Seafood Sizzler Platter for Two" ru="Сизлер с морепродуктами на двоих" />
            </span>
            <span className={styles.sizzlerText}>
              <T
                en="Fish, crab, prawns, calamari and jumbo prawns with garlic lime butter, two sides, salad, chips, grilled vegetables and rice."
                ru="Рыба, краб, креветки, кальмар и королевские креветки с чесночно-лаймовым маслом, два гарнира, салат, фри, овощи гриль и рис."
              />
            </span>
            <span className={styles.sizzlerPrice}>LKR 13,000</span>
          </div>
        </div>
      </Container>

      {/* ---------- Full menu ---------- */}
      <Container className={styles.menu}>
        <div className={styles.columns}>
          {menuCategories.map((c) => (
            <CategoryCard key={c.id} category={c} />
          ))}
        </div>

        <Card tone="dark" pad="none" className={styles.cta} {...reveal()}>
          <div>
            <div className={styles.ctaTitle}>
              <T en="Hungry already?" ru="Уже проголодались?" />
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
    </div>
  );
}
