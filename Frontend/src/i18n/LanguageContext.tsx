import { useCallback, useEffect, useMemo, useSyncExternalStore, type ReactNode } from 'react';
import { LanguageContext, type Lang, type LanguageContextValue } from './context';

const STORAGE_KEY = 'seasalt-lang';

/* The choice lives in localStorage. Prerendered HTML is always English, so the
   server snapshot is 'en': React hydrates the English markup first, then
   switches to the stored language — no hydration mismatch. */

const listeners = new Set<() => void>();

function readStoredLang(): Lang {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === 'ru' ? 'ru' : 'en';
  } catch {
    return 'en';
  }
}

let current: Lang | null = null;

const langStore = {
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  getSnapshot: (): Lang => (current ??= readStoredLang()),
  getServerSnapshot: (): Lang => 'en',
};

/** Holds the EN / RU choice for the whole site and remembers it per browser. */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(langStore.subscribe, langStore.getSnapshot, langStore.getServerSnapshot);

  const setLang = useCallback((next: Lang) => {
    current = next;
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* storage unavailable — language still switches for this visit */
    }
    listeners.forEach((l) => l());
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo<LanguageContextValue>(() => ({ lang, setLang, t: (text) => text[lang] }), [lang, setLang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
