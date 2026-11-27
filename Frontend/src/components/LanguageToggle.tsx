import { useLang, type Lang } from '../i18n/context';
import styles from './LanguageToggle.module.css';

const OPTIONS: Lang[] = ['en', 'ru'];

/** EN / RU segmented pill. */
export function LanguageToggle({ className }: { className?: string }) {
  const { lang, setLang } = useLang();
  return (
    <div role="group" aria-label="Language" className={[styles.toggle, className].filter(Boolean).join(' ')}>
      {OPTIONS.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={lang === option}
          onClick={() => setLang(option)}
          className={[styles.option, lang === option && styles.active].filter(Boolean).join(' ')}
        >
          {option.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
