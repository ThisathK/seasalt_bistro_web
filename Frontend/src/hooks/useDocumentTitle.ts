import { useEffect } from 'react';
import { useLang, type Bilingual } from '../i18n/context';

/** Sets the browser tab title for the current page and language. */
export function useDocumentTitle(title: Bilingual) {
  const { t } = useLang();
  const text = t(title);
  useEffect(() => {
    document.title = text;
  }, [text]);
}
