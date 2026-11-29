import { Eyebrow, Section, SectionTitle } from '../../components';
import { publishedFaq } from '../../data/faq';
import { reveal } from '../../hooks/useScrollReveal';
import { useLang } from '../../i18n/context';
import { T } from '../../i18n/T';
import styles from './FaqSection.module.css';

/**
 * Questions and answers as native <details> — the text is in the HTML whether
 * or not a panel is open, works without JavaScript, and mirrors the FAQPage
 * structured data (src/data/seo.ts).
 */
export function FaqSection() {
  const { t } = useLang();
  if (publishedFaq.length === 0) return null;

  return (
    <Section id="faq" pad="md" ariaLabelledby="faq-title">
      <div className={styles.grid}>
        <div className={styles.head} {...reveal()}>
          <Eyebrow>
            <T en="GOOD TO KNOW" ru="ПОЛЕЗНО ЗНАТЬ" />
          </Eyebrow>
          <SectionTitle id="faq-title">
            <T
              en={<><span className={styles.titleLight}>Got any</span> <span className={styles.titleBold}>Questions?</span></>}
              ru={<><span className={styles.titleLight}>Остались</span> <span className={styles.titleBold}>вопросы?</span></>}
            />
          </SectionTitle>
        </div>

        <div className={styles.list} {...reveal(80)}>
          {publishedFaq.map((item) => (
            <details key={item.question.en} className={styles.item}>
              <summary className={styles.question}>
                <h3 className={styles.questionText}>{t(item.question)}</h3>
                <span aria-hidden="true" className={styles.toggle} />
              </summary>
              <p className={styles.answer}>{t(item.answer)}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}
