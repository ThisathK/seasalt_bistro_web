import { responsive } from '../../data/images';
import { useState } from 'react';
import { Badge, Button, DeliveryButtons, Eyebrow, Section, SectionTitle, WaveDivider } from '../../components';
import { dishTabs, dishes, type Dish, type DishCategory } from '../../data/home';
import { useLang } from '../../i18n/context';
import { T } from '../../i18n/T';
import styles from './MenuPreview.module.css';
import { reveal } from '../../hooks/useScrollReveal';

function DishCard({ dish }: { dish: Dish }) {
  const { t } = useLang();
  const name = t(dish.name);
  return (
    <article className={styles.dish}>
      <div className={styles.dishText}>
        <h3 className={[styles.dishName, name.length > 20 && styles.dishNameLong].filter(Boolean).join(' ')}>{name}</h3>
        <p className={styles.dishDesc}>{t(dish.description)}</p>
        <p className={styles.dishPrice}>{t(dish.price)}</p>
      </div>
      <div aria-hidden="true" className={styles.rule} />
      <div className={styles.dishMedia}>
        <img
          {...responsive(dish.image, '(max-width: 760px) 86vw, (max-width: 1100px) 42vw, 320px')}
          alt={dish.name.en}
          loading="lazy"
          className={styles.dishImg}
          style={{
            objectPosition: dish.imagePosition ?? '50% 50%',
            transform: dish.imageScale ? `scale(${dish.imageScale})` : undefined,
          }}
        />
        {dish.badge && (
          <Badge tone={dish.badge.tone} className={styles.dishBadge}>
            {t(dish.badge.label)}
          </Badge>
        )}
      </div>
    </article>
  );
}

export function MenuPreview() {
  const { t } = useLang();
  const [active, setActive] = useState<DishCategory>('sea');
  const visible = dishes.filter((d) => d.categories.includes(active));

  return (
    <Section id="menu" tone="sand" pad="lg">
      <div className={styles.head} {...reveal()}>
        <div>
          <Eyebrow>
            <T en="FROM THE SEA" ru="ДАРЫ МОРЯ" />
          </Eyebrow>
          <SectionTitle size="display">
            <T en="The Menu" ru="Меню" />
          </SectionTitle>
          <WaveDivider width={94} className={styles.wave} />
        </div>
        <div role="tablist" aria-label="Menu categories" className={styles.tabs}>
          {dishTabs.map((tab) => {
            const selected = tab.id === active;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`tab-${tab.id}`}
                aria-selected={selected}
                aria-controls="dish-panel"
                onClick={() => setActive(tab.id)}
                className={[styles.tab, selected && styles.tabActive].filter(Boolean).join(' ')}
              >
                <span>{t(tab.label)}</span>
                <span aria-hidden="true" className={styles.tabBar} />
              </button>
            );
          })}
        </div>
      </div>

      <div id="dish-panel" role="tabpanel" aria-labelledby={`tab-${active}`} className={styles.grid} {...reveal(80)}>
        {visible.map((dish) => (
          <DishCard key={dish.name.en} dish={dish} />
        ))}
      </div>

      <div className={styles.foot} {...reveal()}>
        <Button to="/menu" variant="dark" hover="orange" arrow>
          <T en="FULL MENU" ru="ВСЁ МЕНЮ" />
        </Button>
        <span aria-hidden="true" className={styles.divider} />
        <DeliveryButtons />
      </div>
    </Section>
  );
}
