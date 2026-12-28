import { Button, Photo, Section, SectionTitle } from '../../components';
import { img } from '../../data/images';
import { T } from '../../i18n/T';
import styles from './GallerySection.module.css';
import { reveal } from '../../hooks/useScrollReveal';

const TALL = '(max-width: 760px) 92vw, (max-width: 1100px) 44vw, 330px';
const SHORT = '(max-width: 760px) 45vw, (max-width: 1100px) 44vw, 330px';

export function GallerySection() {
  return (
    <Section id="gallery" pad="xl">
      <div className={styles.head} {...reveal()}>
        <SectionTitle size="display">
          <T en={<>Evenings at <em>Seasalt</em></>} ru={<>Вечера в <em>Seasalt</em></>} />
        </SectionTitle>
        <p className={styles.sub}>
          <T
            en="Lantern light, live music, warm timber and the sound of the tide."
            ru="Свет фонарей, живая музыка, тёплое дерево и шум прибоя."
          />
        </p>
      </div>

      <div className={styles.grid} {...reveal(80)}>
        <Photo src={img.grilledFishCandlelit} sizes={TALL} alt="Grilled fish served at a candlelit table under string lights" variant="gallery" className={styles.tall} />
        <div className={styles.stack}>
          <Photo src={img.liveMusicFullHouse} sizes={SHORT} alt="A full dining room watching an acoustic duo play under the woven lanterns" variant="gallery" className={styles.short} />
          <Photo src={img.seafoodPlatter} sizes={SHORT} alt="A seafood platter of grilled prawns, jumbo prawns and calamari with lemon" variant="gallery" className={styles.short} />
        </div>
        <Photo src={img.liveMusicPortrait} sizes={TALL} alt="The acoustic duo playing behind a lantern-lit dining room" variant="gallery" className={styles.tall} />
        <div className={styles.stack}>
          <Photo src={img.guestsCoupleDrinks} sizes={SHORT} alt="A couple sharing drinks at a timber table" position="50% 35%" variant="gallery" className={styles.short} />
          <Photo src={img.dessertLanterns} sizes={SHORT} alt="Dessert served under the lantern-lit dining room" variant="gallery" className={styles.short} />
        </div>
      </div>

      <div className={styles.more} {...reveal()}>
        <Button to="/gallery" variant="dark" size="lg" hover="orange" arrow>
          <T en="SEE MORE PHOTOS" ru="БОЛЬШЕ ФОТО" />
        </Button>
      </div>
    </Section>
  );
}
