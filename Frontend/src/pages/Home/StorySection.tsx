import { Eyebrow, Photo, Section, SectionTitle, WaveDivider } from '../../components';
import { img, responsive } from '../../data/images';
import { T } from '../../i18n/T';
import styles from './StorySection.module.css';
import { reveal } from '../../hooks/useScrollReveal';

const facts = [
  { title: { en: 'Morning catch', ru: 'Утренний улов' }, text: { en: 'Chosen at the boats each day', ru: 'Каждый день прямо с лодок' } },
  { title: { en: 'Open-flame grill', ru: 'Открытый огонь' }, text: { en: 'Simple, smoky, unhurried', ru: 'Просто, с дымком, без спешки' } },
  { title: { en: 'Steps from the beach', ru: 'В шаге от пляжа' }, text: { en: 'Just across the road', ru: 'Прямо через дорогу' } },
];

export function StorySection() {
  return (
    <Section
      id="story"
      pad="lg"
      className={styles.story}
      background={
        <>
          <img {...responsive(img.storyBg, '100vw')} alt="" aria-hidden="true" loading="lazy" className={styles.bg} />
          <div aria-hidden="true" className={styles.bgFade} />
        </>
      }
    >
      <div className={styles.layout}>
        <div className={styles.copy} {...reveal()}>
          <Eyebrow>
            <T en="OUR STORY" ru="О НАС" />
          </Eyebrow>
          <SectionTitle>
            <T en="A relaxed seafood bistro, steps from Unawatuna beach" ru="Уютное рыбное бистро в шаге от пляжа Унаватуны" />
          </SectionTitle>
          <WaveDivider />
          <p className={styles.lead}>
            <T
              en="One of the best seafood restaurants in Unawatuna: seafood from the morning boats, cooked over open flame and served beneath woven lanterns — just across the road from the beach. Come for lunch in the shade, stay for the sunset."
              ru="Один из лучших ресторанов морепродуктов в Унаватуне: улов с утренних лодок, приготовленный на открытом огне и поданный под плетёными фонарями — через дорогу от пляжа. Приходите на обед в тени и оставайтесь до заката."
            />
          </p>
          <div className={styles.facts}>
            {facts.map((f) => (
              <div key={f.title.en} className={styles.fact}>
                <span className={styles.factTitle}>
                  <T {...f.title} />
                </span>
                <span className={styles.factText}>
                  <T {...f.text} />
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className={styles.photos} {...reveal(120)}>
          <Photo src={img.bar} sizes="(max-width: 1100px) 45vw, 300px" alt="The bar at Seasalt Bistro" variant="card" className={styles.photo} />
          <Photo src={img.crabCurry} sizes="(max-width: 760px) 86vw, (max-width: 1100px) 42vw, 320px" alt="A crab plate served at the table" variant="card" className={styles.photo} />
        </div>
      </div>
    </Section>
  );
}
