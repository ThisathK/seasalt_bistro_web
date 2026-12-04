import { Badge, Eyebrow, Icon, Photo, Section, SectionTitle, WaveDivider } from '../../components';
import { img, responsive } from '../../data/images';
import { reveal } from '../../hooks/useScrollReveal';
import { T } from '../../i18n/T';
import styles from './ToddySection.module.css';

const ingredients = [
  { title: { en: 'Natural toddy', ru: 'Натуральный тодди' }, text: { en: 'Tapped from the coconut palm', ru: 'Сок цветков кокосовой пальмы' } },
  { title: { en: 'Pure honey', ru: 'Чистый мёд' }, text: { en: 'Golden bee’s honey', ru: 'Натуральный пчелиный мёд' } },
  { title: { en: 'Ceylon cinnamon', ru: 'Цейлонская корица' }, text: { en: 'World-renowned, from Sri Lanka', ru: 'Знаменитая на весь мир' } },
];

/** Traditional toddy: the drink, how it's tapped, and the two offers. */
export function ToddySection() {
  return (
    <Section
      id="toddy"
      tone="butter"
      pad="lg"
      className={styles.toddy}
      ariaLabelledby="toddy-title"
      background={
        <>
          <img {...responsive(img.coconutPlantation, '100vw')} alt="" aria-hidden="true" loading="lazy" className={styles.bg} />
          <div aria-hidden="true" className={styles.bgFade} />
        </>
      }
    >
      <div className={styles.layout}>
        <div className={styles.copy} {...reveal()}>
          <Eyebrow>
            <T en="A SRI LANKAN TRADITION" ru="ТРАДИЦИЯ ШРИ-ЛАНКИ" />
          </Eyebrow>
          <SectionTitle id="toddy-title">
            <T en={<>Traditional <em>toddy</em></>} ru={<>Традиционный <em>тодди</em></>} />
          </SectionTitle>
          <WaveDivider />
          <p className={styles.lead}>
            <T
              en="Toddy is one of the island’s oldest drinks. At first light, tappers climb the coconut palms and cross between the treetops on rope lines to collect the sweet sap of the coconut flower. Naturally fermented and lightly sparkling, with nothing added — we pour it fresh, the traditional way."
              ru="Тодди — один из древнейших напитков острова. На рассвете сборщики забираются на кокосовые пальмы и переходят между кронами по канатам, собирая сладкий сок цветков кокоса. Он бродит естественным путём, слегка игристый и без добавок — мы подаём его свежим, по традиции."
            />
          </p>

          <div className={styles.offers}>
            <div className={styles.offer}>
              <span className={styles.offerIcon}>
                <Icon name="plate" size={22} />
              </span>
              <div>
                <h3 className={styles.offerTitle}>
                  <T en="Free with any fish" ru="Бесплатно к любой рыбе" />
                </h3>
                <p className={styles.offerText}>
                  <T
                    en="Order any fish and your toddy is on us. On its own, a toddy is LKR 800."
                    ru="Закажите любую рыбу — и тодди за наш счёт. Отдельно тодди стоит LKR 800."
                  />
                </p>
              </div>
              <Badge tone="apricot" className={styles.price}>
                LKR 800
              </Badge>
            </div>

            <div className={styles.offer}>
              <span className={styles.offerIcon}>
                <Icon name="clock" size={22} />
              </span>
              <div>
                <h3 className={styles.offerTitle}>
                  <T en="Happy hours · 11 am & 11 pm" ru="Счастливые часы · 11:00 и 23:00" />
                </h3>
                <p className={styles.offerText}>
                  <T
                    en="Buy any two cocktails and get our Toddy, Honey & Cinnamon special free."
                    ru="Купите два любых коктейля — и получите наш фирменный «Тодди, мёд и корица» бесплатно."
                  />
                </p>
              </div>
              <Badge tone="teal" className={styles.price}>
                <T en="FREE" ru="БЕСПЛАТНО" />
              </Badge>
            </div>
          </div>

          <p id="toddy-special" className={styles.specialLabel}>
            <T en="IN THE TODDY, HONEY & CINNAMON SPECIAL" ru="В НАПИТКЕ «ТОДДИ, МЁД И КОРИЦА»" />
          </p>
          <ul className={styles.ingredients} aria-labelledby="toddy-special">
            {ingredients.map((item) => (
              <li key={item.title.en} className={styles.ingredient}>
                <span className={styles.ingredientTitle}>
                  <T {...item.title} />
                </span>
                <span className={styles.ingredientText}>
                  <T {...item.text} />
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.photos} {...reveal(120)}>
          <Photo
            src={img.toddyTapper}
            sizes="(max-width: 760px) 92vw, (max-width: 1100px) 60vw, 600px"
            alt="A toddy tapper high in a coconut palm with a rope coil and a collecting pot"
            position="55% 40%"
            className={styles.tapper}
          />
          <Photo
            src={img.toddyClayPot}
            sizes="(max-width: 760px) 44vw, 240px"
            alt="Toddy served over crushed ice in a clay cup with cinnamon and star anise at Seasalt Bistro"
            position="50% 60%"
            className={styles.pot}
          />
          <span className={styles.caption}>
            <T en="Tapped at dawn, poured fresh" ru="Собран на рассвете, подан свежим" />
          </span>
        </div>
      </div>
    </Section>
  );
}
