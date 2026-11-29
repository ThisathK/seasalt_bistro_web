// Prerender every route to static HTML after `vite build`.
// (Also inlines the CSS — see inlineStylesheets.)
//
// 1. `vite build` produced the browser bundle and dist/index.html (the template).
// 2. `vite build --ssr src/entry-server.tsx --outDir dist-server` produced a
//    Node build of the same app.
// 3. This script renders each route into the template, adds the page's head
//    tags (title, description, Open Graph, JSON-LD), writes sitemap.xml and
//    points robots.txt at it. The browser then hydrates the HTML (main.tsx).
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const serverDir = path.join(root, 'dist-server');

const { render, headTags, indexablePages, pages, SITE_URL, absoluteUrl } = await import(
  pathToFileURL(path.join(serverDir, 'entry-server.js')).href
);

/* The stylesheet is small (~12 KB gzipped), so it's inlined: one round trip
   less before the first paint on mobile. Font URLs inside it are absolute. */
async function inlineStylesheets(html) {
  const links = [...html.matchAll(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/g)];
  for (const [tag, href] of links) {
    const css = await fs.readFile(path.join(dist, href), 'utf8');
    if (css.includes('</style')) throw new Error(`${href} cannot be inlined`);
    html = html.replace(tag, () => `<style>${css}</style>`);
  }
  return html;
}

const template = await inlineStylesheets(await fs.readFile(path.join(dist, 'index.html'), 'utf8'));

/** Swap the template's placeholder title/description for the page's tags and fill #root. */
function buildPage(page, url) {
  const html = render(url);
  const head = template
    .replace(/\s*<title>[\s\S]*?<\/title>/, '')
    .replace(/\s*<meta\s+name="description"[\s\S]*?\/>/, '')
    .replace('</head>', `    ${headTags(page)}\n  </head>`);
  if (!head.includes('<div id="root"></div>')) throw new Error('index.html must contain <div id="root"></div>');
  return head.replace('<div id="root"></div>', `<div id="root">${html}</div>`);
}

/** "/" → dist/index.html, "/menu" → dist/menu/index.html (works on any static host). */
function outFile(routePath) {
  return routePath === '/' ? path.join(dist, 'index.html') : path.join(dist, routePath.slice(1), 'index.html');
}

for (const page of indexablePages) {
  const file = outFile(page.path);
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, buildPage(page, page.path));
  console.log(`prerendered ${page.path.padEnd(14)} → ${path.relative(root, file)}`);
}

// 404 page — most static hosts (Netlify, Vercel, Cloudflare Pages, GitHub Pages) serve dist/404.html.
await fs.writeFile(path.join(dist, '404.html'), buildPage(pages.notFound, '/404'));
console.log(`prerendered 404            → dist/404.html`);

// sitemap.xml
const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexablePages
  .map((p) => `  <url>\n    <loc>${absoluteUrl(p.path)}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`)
  .join('\n')}
</urlset>
`;
await fs.writeFile(path.join(dist, 'sitemap.xml'), sitemap);
console.log('wrote sitemap.xml');

// robots.txt (copied from public/) — keep its Sitemap line on the real domain.
const robotsPath = path.join(dist, 'robots.txt');
const robots = await fs.readFile(robotsPath, 'utf8');
await fs.writeFile(robotsPath, robots.replace(/^Sitemap:.*$/m, `Sitemap: ${SITE_URL}/sitemap.xml`));

await fs.rm(serverDir, { recursive: true, force: true });

if (SITE_URL.includes('.example')) {
  console.warn(
    `\n⚠  SITE_URL is still the placeholder "${SITE_URL}". Set the real domain in src/data/seo.ts\n` +
      '   before deploying — canonical links, Open Graph, sitemap.xml and robots.txt all use it.\n',
  );
}
