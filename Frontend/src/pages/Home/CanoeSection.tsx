import { Badge, Eyebrow, Photo, Section, SectionTitle } from '../../components';
import { img } from '../../data/images';
import { T } from '../../i18n/T';
import styles from './CanoeSection.module.css';
import { reveal } from '../../hooks/useScrollReveal';

const steps = [
  { en: 'Choose your fish', ru: 'Выберите рыбу' },
  { en: 'Tell us how to cook it', ru: 'Скажите, как приготовить' },
  { en: 'Fresh off the grill', ru: 'Прямо с гриля' },
];

export function CanoeSection() {
  return (
    <Section id="canoe" tone="dark" pad="md" className={styles.canoe} innerClassName={styles.layout}>
      <div className={styles.copy} {...reveal()}>
        <Eyebrow tone="onDark">
          <T en="OUR SIGNATURE · THE SEAFOOD CANOE" ru="НАША ГОРДОСТЬ · РЫБНОЕ КАНОЭ" />
        </Eyebrow>
        <SectionTitle accent className={styles.title}>
          <T en={<>Pick your fish, <em>straight from the canoe</em></>} ru={<>Выберите рыбу <em>прямо из каноэ</em></>} />
        </SectionTitle>
        <p className={styles.lead}>
          <T
            en="Our seafood canoe is packed with ice and the day's fresh catch — reef fish, snapper, prawns and whatever the boats brought in. Walk up, choose the one you like, and we'll take it straight to the grill."
            ru="Наше рыбное каноэ наполнено льдом и свежим уловом дня — рифовая рыба, люциан, креветки и всё, что привезли лодки. Подойдите, выберите понравившуюся рыбу, и мы сразу отправим её на гриль."
          />
        </p>

        <ol className={styles.steps}>
          {steps.map((s, i) => (
            <li key={s.en} className={styles.step}>
              <span className={styles.stepNum}>{String(i + 1).padStart(2, '0')}</span>
              <span className={styles.stepText}>
                <T {...s} />
              </span>
            </li>
          ))}
        </ol>

        <div className={styles.dayPrice}>
          <Badge tone="apricot" className={styles.dayBadge}>
            <T en="DAY PRICE" ru="ЦЕНА ДНЯ" />
          </Badge>
          <span>
            <T
              en="No fixed menu price — the canoe follows the day's price, set by the morning catch. Ask our team for today's rate."
              ru="Фиксированной цены нет — она зависит от утреннего улова. Уточните цену дня у нашей команды."
            />
          </span>
        </div>
      </div>

      <div className={styles.gallery} {...reveal(120)}>
        <Photo
          src={img.canoeFish}
          sizes="(max-width: 760px) 86vw, (max-width: 1100px) 50vw, 400px"
          alt="Fresh parrotfish, snapper and reef fish on ice in the seafood canoe"
          variant="dark"
          className={styles.main}
        />
        <div className={styles.stack}>
          <Photo
            src={img.lobstersHeld}
            sizes="(max-width: 760px) 45vw, (max-width: 1100px) 33vw, 260px"
            alt="Fresh rock lobsters held up outside Seasalt Bistro"
            position="50% 30%"
            variant="dark"
            className={styles.upper}
          />
          <Photo
            src={img.canoeNight}
            sizes="(max-width: 760px) 45vw, (max-width: 1100px) 33vw, 260px"
            alt="The seafood canoe lit up in the open-air dining room at night"
            variant="dark"
            className={styles.lower}
          />
        </div>
      </div>
    </Section>
  );
}
