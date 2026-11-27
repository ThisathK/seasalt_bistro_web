import { useEffect } from 'react';
import type { PageMeta } from '../data/seo';
import { useLang } from '../i18n/context';

/**
 * Keeps the tab title and meta description in step with the current page and
 * language. The prerendered HTML already carries the English head tags
 * (see src/data/seo.ts); this only matters after client-side navigation or a
 * switch to Russian.
 */
export function usePageMeta(page: PageMeta) {
  const { t } = useLang();
  const title = t(page.title);
  const description = t(page.description);

  useEffect(() => {
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [title, description]);
}
