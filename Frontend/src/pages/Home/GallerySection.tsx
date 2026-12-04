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
        <Photo src={img.grilledFishCandlelit} sizes="(max-width: 760px) 92vw, (max-width: 1100px) 44vw, 330px" alt="Grilled fish served at a candlelit table under string lights" variant="gallery" className={styles.tall} />
        <div className={styles.stack}>
          <Photo src={img.cooler} sizes="(max-width: 760px) 45vw, (max-width: 1100px) 44vw, 330px" alt="A fresh fruit cooler with a lime twist" variant="gallery" className={styles.short} />
          <Photo src={img.seafoodPlatter} sizes="(max-width: 760px) 45vw, (max-width: 1100px) 44vw, 330px" alt="A seafood platter of grilled prawns, jumbo prawns and calamari with lemon" variant="gallery" className={styles.short} />
        </div>
        <Photo src={img.seafoodSalad} sizes="(max-width: 760px) 92vw, (max-width: 1100px) 44vw, 330px" alt="Seafood salad on a timber table" variant="gallery" className={styles.tall} />
        <div className={styles.stack}>
          <Photo src={img.dessertLanterns} sizes="(max-width: 760px) 45vw, (max-width: 1100px) 44vw, 330px" alt="Dessert served under the lantern-lit dining room" variant="gallery" className={styles.short} />
          <Photo src={img.brownie} sizes="(max-width: 760px) 45vw, (max-width: 1100px) 44vw, 330px" alt="Chocolate dessert with ice cream" variant="gallery" className={styles.short} />
        </div>
      </div>
    </Section>
  );
}
