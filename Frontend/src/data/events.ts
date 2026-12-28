import liveMusicAcoustic from '../assets/images/live-music-acoustic.webp';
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

/**
 * Slides in the home page "Events & nights out" carousel, in order (the first
 * one shows first), and the schema.org Event data. Edit or reorder freely.
 */
export const events: SeasaltEvent[] = [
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
    startDate: '2027-01-01T20:00:00+05:30',
    schemaType: 'MusicEvent',
    when: { main: { en: "New Year's Day", ru: '1 января' }, sub: { en: 'Fri, 1 January', ru: 'Пт, 1 января' } },
    showtime: { main: { en: '20:00', ru: '20:00' }, sub: { en: '8:00 pm', ru: '8 вечера' } },
    entry: openToAll,
    cta: { en: 'BOOK A TABLE', ru: 'ЗАБРОНИРОВАТЬ СТОЛИК' },
    note: { en: 'Start 2027 by the sea.', ru: 'Встречайте 2027 год у моря.' },
  },
];
