import devilDance from '../assets/images/devil-dance-performance.webp';
import liveMusicAcoustic from '../assets/images/live-music-acoustic.webp';
import liveMusicSinger from '../assets/images/live-music-singer.webp';
import type { Bilingual } from '../i18n/context';

/** A fact tile: a main line and a smaller second line. */
interface Fact {
  main: Bilingual;
  sub: Bilingual;
}

export interface SeasaltEvent {
  id: string;
  /** `christmas` gets the festive red card; everything else uses the site's dark card. */
  theme: 'default' | 'christmas';
  /** Small pill on the photo. */
  tag: Bilingual;
  kicker: Bilingual;
  name: Bilingual;
  description: Bilingual;
  image: string;
  imageAlt: string;
  /** CSS object-position for the photo. */
  imagePosition?: string;
  /** ISO date (or date-time in Sri Lanka time, UTC+05:30) for <time> and schema.org. */
  startDate: string;
  /** schema.org type: DanceEvent, MusicEvent… */
  schemaType: string;
  when: Fact;
  showtime: Fact;
  entry: Fact;
  cta: Bilingual;
  note: Bilingual;
}

const openToAll: Fact = { main: { en: 'Open to all', ru: 'Для всех' }, sub: { en: 'No dress code', ru: 'Без дресс-кода' } };
// TODO: replace with the real start times of the two live music nights.
const timeTba: Fact = { main: { en: 'Evening', ru: 'Вечером' }, sub: { en: 'Time to be announced', ru: 'Время уточняется' } };

/**
 * Slides in the home page "Events & nights out" carousel, in order (the first
 * one shows first), and the schema.org Event data. Edit or reorder freely.
 */
export const events: SeasaltEvent[] = [
  {
    id: 'devil-dance',
    theme: 'default',
    tag: { en: 'LIVE PERFORMANCE', ru: 'ЖИВОЕ ВЫСТУПЛЕНИЕ' },
    kicker: { en: 'FEATURED EVENT', ru: 'ГЛАВНОЕ СОБЫТИЕ' },
    name: { en: 'The Devil Dance', ru: 'Танец дьявола' },
    description: {
      en: "A centuries-old masked dance from Sri Lanka's southern coast. Carved masks, swirling costumes and the thunder of traditional drums — performed live, just a few steps from your table.",
      ru: 'Многовековой танец в масках с южного побережья Шри-Ланки. Резные маски, яркие костюмы и гром традиционных барабанов — вживую, в нескольких шагах от вашего столика.',
    },
    image: devilDance,
    imageAlt: 'A Sri Lankan devil dancer in a carved cobra mask beside a drummer in traditional dress',
    imagePosition: '50% 30%',
    startDate: '2026-12-24T20:00:00+05:30',
    schemaType: 'DanceEvent',
    when: { main: { en: 'Christmas Eve', ru: 'Канун Рождества' }, sub: { en: 'Thu, 24 December', ru: 'Чт, 24 декабря' } },
    showtime: { main: { en: '20:00', ru: '20:00' }, sub: { en: '8:00 pm', ru: '8 вечера' } },
    entry: openToAll,
    cta: { en: 'BOOK A TABLE FOR THE SHOW', ru: 'ЗАБРОНИРОВАТЬ СТОЛИК НА ШОУ' },
    note: { en: 'Front tables go first — book early.', ru: 'Первые ряды разбирают быстро — бронируйте заранее.' },
  },
  {
    id: 'christmas-live-music',
    theme: 'christmas',
    tag: { en: 'CHRISTMAS DAY', ru: 'РОЖДЕСТВО' },
    kicker: { en: 'LIVE MUSIC · SPECIAL EVENT', ru: 'ЖИВАЯ МУЗЫКА · ОСОБЫЙ ВЕЧЕР' },
    name: { en: 'Christmas Night Live', ru: 'Рождественский вечер вживую' },
    description: {
      en: 'Celebrate Christmas Day by the sea. A live singer and band, festive favourites and a long seafood dinner under the lanterns — bring the whole table.',
      ru: 'Встречайте Рождество у моря: живой вокал и группа, праздничные хиты и долгий ужин из морепродуктов под фонарями — приходите всей компанией.',
    },
    image: liveMusicSinger,
    imageAlt: 'A singer in a dark suit performing live with a band behind him',
    imagePosition: '50% 25%',
    startDate: '2026-12-25',
    schemaType: 'MusicEvent',
    when: { main: { en: 'Christmas Day', ru: 'Рождество' }, sub: { en: 'Fri, 25 December', ru: 'Пт, 25 декабря' } },
    showtime: timeTba,
    entry: openToAll,
    cta: { en: 'BOOK FOR CHRISTMAS', ru: 'ЗАБРОНИРОВАТЬ НА РОЖДЕСТВО' },
    note: { en: 'Christmas tables fill fast — book early.', ru: 'Столики на Рождество разбирают быстро.' },
  },
  {
    id: 'new-year-live-music',
    theme: 'default',
    tag: { en: 'LIVE MUSIC', ru: 'ЖИВАЯ МУЗЫКА' },
    kicker: { en: 'SPECIAL EVENT', ru: 'ОСОБЫЙ ВЕЧЕР' },
    name: { en: "New Year's Day Live", ru: 'Новогодний вечер вживую' },
    description: {
      en: 'Start the year slowly: an easy acoustic set on New Year’s Day, cold drinks and fresh seafood, just across the road from the beach.',
      ru: 'Начните год неспешно: акустический концерт в первый день года, прохладные напитки и свежие морепродукты через дорогу от пляжа.',
    },
    image: liveMusicAcoustic,
    imageAlt: 'A musician in sunglasses singing and playing an acoustic guitar',
    imagePosition: '50% 35%',
    startDate: '2027-01-01',
    schemaType: 'MusicEvent',
    when: { main: { en: "New Year's Day", ru: '1 января' }, sub: { en: 'Fri, 1 January', ru: 'Пт, 1 января' } },
    showtime: timeTba,
    entry: openToAll,
    cta: { en: 'BOOK A TABLE', ru: 'ЗАБРОНИРОВАТЬ СТОЛИК' },
    note: { en: 'Start 2027 by the sea.', ru: 'Встречайте 2027 год у моря.' },
  },
];
