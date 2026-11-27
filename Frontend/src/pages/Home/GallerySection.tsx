import { Photo, Section, SectionTitle } from '../../components';
import { img } from '../../data/images';
import { T } from '../../i18n/T';
import styles from './GallerySection.module.css';
import { reveal } from '../../hooks/useScrollReveal';

export function GallerySection() {
  return (
    <Section id="gallery" pad="xl">
      <div className={styles.head} {...reveal()}>
        <SectionTitle size="display">
          <T en={<>Evenings at <em>Seasalt</em></>} ru={<>Вечера в <em>Seasalt</em></>} />
        </SectionTitle>
        <p className={styles.sub}>
          <T en="Lantern light, warm timber and the sound of the tide." ru="Свет фонарей, тёплое дерево и шум прибоя." />
        </p>
      </div>

      <div className={styles.grid} {...reveal(80)}>
        <Photo src={img.grilledFishCandlelit} alt="Grilled fish served at a candlelit table under string lights" variant="gallery" className={styles.tall} />
        <div className={styles.stack}>
          <Photo src={img.cooler} alt="A fresh cooler at the bar" variant="gallery" className={styles.short} />
          <Photo src={img.crabPrawnPlatter} alt="Crab and prawn platter" variant="gallery" className={styles.short} />
        </div>
        <Photo src={img.seafoodSalad} alt="Seafood salad on a timber table" variant="gallery" className={styles.tall} />
        <div className={styles.stack}>
          <Photo src={img.dessertLanterns} alt="Dessert served under the lantern-lit dining room" variant="gallery" className={styles.short} />
          <Photo src={img.brownie} alt="Chocolate dessert with ice cream" variant="gallery" className={styles.short} />
        </div>
      </div>
    </Section>
  );
}
