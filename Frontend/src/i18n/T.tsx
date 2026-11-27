import type { ReactNode } from 'react';
import { useLang } from './context';

interface TProps {
  en: ReactNode;
  ru: ReactNode;
}

/** Inline bilingual text: renders `en` or `ru` depending on the active language. */
export function T({ en, ru }: TProps) {
  const { lang } = useLang();
  return <>{lang === 'ru' ? ru : en}</>;
}
