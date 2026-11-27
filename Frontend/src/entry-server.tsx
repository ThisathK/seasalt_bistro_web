/* Server entry for the prerender step (scripts/prerender.mjs).
   Built with `vite build --ssr`; never shipped to the browser. */
/* eslint-disable react/only-export-components -- not a component module; fast refresh never loads it */
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';

export { SITE_URL, absoluteUrl, headTags, indexablePages, pages } from './data/seo';

/** Full HTML for the #root element at a given URL path. */
export function render(url: string): string {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
}
