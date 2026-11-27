import { createContext, useContext } from 'react';

export type Lang = 'en' | 'ru';

/** A string available in both site languages. */
export interface Bilingual {
  en: string;
  ru: string;
}

export interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  /** Pick the string for the current language. */
  t: (text: Bilingual) => string;
}

export const LanguageContext = createContext<LanguageContextValue | null>(null);

export function useLang(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLang must be used inside <LanguageProvider>');
  return ctx;
}
