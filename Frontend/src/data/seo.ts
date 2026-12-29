import type { Bilingual } from '../i18n/context';
import { events } from './events';
import { publishedFaq } from './faq';
import { menuCategories } from './menu';
import { site } from './site';

/**
 * The live site's address, no trailing slash. Used for canonical links,
 * Open Graph URLs, the sitemap and structured data.
 * TODO: replace with the real domain before going live.
 */
export const SITE_URL = 'https://seasalt-bistro.example';

/** Social share image in /public (1200 × 630). */
export const OG_IMAGE = { path: '/og-image.jpg', width: 1200, height: 630, alt: 'The open-air dining room at Seasalt Bistro, Unawatuna' };

export interface PageMeta {
  path: string;
  title: Bilingual;
  description: Bilingual;
  /** Keep out of search results (e.g. the 404 page). */
  noindex?: boolean;
}

export const pages = {
  home: {
    path: '/',
    title: { en: 'Seasalt Bistro — One of Unawatuna’s best seafood restaurants', ru: 'Seasalt Bistro — один из лучших рыбных ресторанов Унаватуны' },
    description: {
      en: 'One of the best seafood restaurants in Unawatuna, Sri Lanka, just across the road from the beach. Fresh catch from the morning boats, the seafood canoe, breakfast and coffee from 08:00. Open daily 08:00–23:00.',
      ru: 'Один из лучших ресторанов морепродуктов в Унаватуне, Шри-Ланка, через дорогу от пляжа. Свежий улов с утренних лодок, рыбное каноэ, завтраки и кофе с 08:00. Ежедневно 08:00–23:00.',
    },
  },
  menu: {
    path: '/menu',
    title: { en: 'Menu — Seasalt Bistro, Unawatuna', ru: 'Меню — Seasalt Bistro, Унаватуна' },
    description: {
      en: 'The full Seasalt Bistro menu with prices in LKR: breakfast until 11:00, Italian coffee, seafood mains, Sri Lankan curry and kottu, healthy bowls, pasta, pizza, burgers and desserts. Delivery via Uber Eats and PickMe.',
      ru: 'Полное меню Seasalt Bistro с ценами в LKR: завтраки до 11:00, итальянский кофе, блюда из морепродуктов, шри-ланкийское карри и котту, боулы, паста, пицца, бургеры и десерты. Доставка через Uber Eats и PickMe.',
    },
  },
  reservations: {
    path: '/reservations',
    title: { en: 'Reservations — Seasalt Bistro, Unawatuna', ru: 'Бронирование — Seasalt Bistro, Унаватуна' },
    description: {
      en: 'Book a table at Seasalt Bistro in Unawatuna for breakfast or dinner, or arrange a group or tour booking. Reservations are confirmed on WhatsApp: +94 77 388 0068.',
      ru: 'Забронируйте столик в Seasalt Bistro в Унаватуне на завтрак или ужин, или групповое бронирование для тура. Подтверждение в WhatsApp: +94 77 388 0068.',
    },
  },
  gallery: {
    path: '/gallery',
    title: { en: 'Gallery — Seasalt Bistro, Unawatuna', ru: 'Галерея — Seasalt Bistro, Унаватуна' },
    description: {
      en: 'Photos from Seasalt Bistro in Unawatuna: live acoustic music nights, our guests, fresh seafood, lobster, Sri Lankan dishes and desserts, just across the road from the beach.',
      ru: 'Фото Seasalt Bistro в Унаватуне: вечера живой акустической музыки, наши гости, свежие морепродукты, лобстеры, шри-ланкийские блюда и десерты — через дорогу от пляжа.',
    },
  },
  notFound: {
    path: '/404',
    title: { en: 'Page not found — Seasalt Bistro', ru: 'Страница не найдена — Seasalt Bistro' },
    description: {
      en: 'This page does not exist. See the Seasalt Bistro menu or book a table in Unawatuna.',
      ru: 'Такой страницы нет. Посмотрите меню Seasalt Bistro или забронируйте столик в Унаватуне.',
    },
    noindex: true,
  },
} satisfies Record<string, PageMeta>;

/** Routes that are prerendered and listed in the sitemap. */
export const indexablePages: PageMeta[] = [pages.home, pages.menu, pages.gallery, pages.reservations];

export const absoluteUrl = (path: string) => `${SITE_URL}${path === '/' ? '/' : path}`;

/** "LKR 600–12,000" — cheapest to dearest fixed price on the menu (day-price items excluded). */
function menuPriceRange(): string {
  const prices = menuCategories
    .flatMap((c) => c.items)
    .filter((i) => i.price !== 'DAY')
    .map((i) => Number(i.price.replace(/,/g, '')))
    .filter((n) => Number.isFinite(n) && n > 0);
  const fmt = (n: number) => n.toLocaleString('en-US');
  return `LKR ${fmt(Math.min(...prices))}–${fmt(Math.max(...prices))}`;
}

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

/** schema.org Restaurant, built from the same data the pages show. */
export function restaurantJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    '@id': `${SITE_URL}/#restaurant`,
    name: site.name,
    url: absoluteUrl('/'),
    image: absoluteUrl(OG_IMAGE.path),
    logo: absoluteUrl('/favicon-512.png'),
    description: pages.home.description.en,
    telephone: site.phoneHref.replace('tel:', ''),
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Gurukandage Watta',
      addressLocality: 'Unawatuna',
      addressRegion: 'Southern Province',
      addressCountry: 'LK',
    },
    geo: { '@type': 'GeoCoordinates', latitude: site.location.lat, longitude: site.location.lng },
    hasMap: `https://www.google.com/maps/search/?api=1&query=${site.location.lat},${site.location.lng}`,
    openingHoursSpecification: [
      { '@type': 'OpeningHoursSpecification', dayOfWeek: DAYS, opens: '08:00', closes: '23:00' },
    ],
    servesCuisine: ['Seafood', 'Sri Lankan', 'Breakfast'],
    priceRange: menuPriceRange(),
    currenciesAccepted: 'LKR',
    menu: absoluteUrl('/menu'),
    acceptsReservations: absoluteUrl('/reservations'),
    sameAs: [site.social.instagram, site.social.facebook],
  };
}

/** schema.org Events for the home page "Events & nights out" carousel. */
export function eventsJsonLd(): Record<string, unknown>[] {
  // Only dated events: schema.org/Google require a startDate.
  return events.flatMap((ev) => (ev.startDate ? [{
    '@context': 'https://schema.org',
    '@type': ev.schemaType,
    name: `${ev.name.en} at ${site.name}`,
    description: ev.description.en,
    startDate: ev.startDate,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    image: absoluteUrl(ev.image),
    url: absoluteUrl('/#events'),
    location: { '@id': `${SITE_URL}/#restaurant` },
    organizer: { '@id': `${SITE_URL}/#restaurant` },
  }] : []));
}

/** schema.org FAQPage — mirrors the questions shown on the home page. */
export function faqJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: publishedFaq.map((f) => ({
      '@type': 'Question',
      name: f.question.en,
      acceptedAnswer: { '@type': 'Answer', text: f.answer.en },
    })),
  };
}

/** schema.org Menu with every section and item from the menu page. */
export function menuJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Menu',
    '@id': `${SITE_URL}/menu#menu`,
    name: `${site.name} menu`,
    url: absoluteUrl('/menu'),
    inLanguage: 'en',
    hasMenuSection: menuCategories.map((cat) => ({
      '@type': 'MenuSection',
      name: cat.title.en,
      ...(cat.note && { description: cat.note.en }),
      hasMenuItem: cat.items.map((item) => ({
        '@type': 'MenuItem',
        name: item.name,
        ...(item.description && { description: item.description }),
        ...(item.price !== 'DAY' && {
          offers: { '@type': 'Offer', price: item.price.replace(/,/g, ''), priceCurrency: 'LKR' },
        }),
      })),
    })),
  };
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** JSON safe to place inside a <script> tag. */
const jsonForScript = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c');

/** Everything that goes in <head> for a page (English — the default language). */
export function headTags(page: PageMeta): string {
  const title = esc(page.title.en);
  const description = esc(page.description.en);
  const url = absoluteUrl(page.path);
  const image = absoluteUrl(OG_IMAGE.path);

  const tags = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    page.noindex ? `<meta name="robots" content="noindex" />` : `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${esc(site.name)}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="${OG_IMAGE.width}" />`,
    `<meta property="og:image:height" content="${OG_IMAGE.height}" />`,
    `<meta property="og:image:alt" content="${esc(OG_IMAGE.alt)}" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="og:locale:alternate" content="ru_RU" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<script type="application/ld+json">${jsonForScript(restaurantJsonLd())}</script>`,
  ];
  if (page.path === pages.home.path && eventsJsonLd().length > 0) {
    tags.push(`<script type="application/ld+json">${jsonForScript(eventsJsonLd())}</script>`);
  }
  if (page.path === pages.home.path && publishedFaq.length > 0) {
    tags.push(`<script type="application/ld+json">${jsonForScript(faqJsonLd())}</script>`);
  }
  if (page.path === pages.menu.path) {
    tags.push(`<script type="application/ld+json">${jsonForScript(menuJsonLd())}</script>`);
  }
  return tags.join('\n    ');
}
