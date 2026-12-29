import liveMusicPortrait from '../assets/images/live-music-portrait.webp';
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
  /**
   * ISO date (or date-time in Sri Lanka time, UTC+05:30) for <time> and schema.org.
   * Leave out for recurring nights with no fixed date — they are then not listed
   * as a schema.org Event (Google requires a start date).
   */
  startDate?: string;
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
    id: 'live-music-nights',
    theme: 'default',
    tag: { en: 'LIVE MUSIC', ru: 'ЖИВАЯ МУЗЫКА' },
    kicker: { en: 'ON SELECTED NIGHTS', ru: 'В ИЗБРАННЫЕ ВЕЧЕРА' },
    name: { en: 'Live Music Nights', ru: 'Вечера живой музыки' },
    description: {
      en: 'On selected evenings, local musicians play acoustic sets under the lanterns. Cold drinks, fresh seafood and a song for every table, just across the road from the beach.',
      ru: 'В избранные вечера местные музыканты играют акустику под фонарями. Прохладные напитки, свежие морепродукты и песня для каждого стола — через дорогу от пляжа.',
    },
    image: liveMusicPortrait,
    imageAlt: 'An acoustic duo playing behind a lantern-lit dining room full of guests',
    imagePosition: '50% 40%',
    schemaType: 'MusicEvent',
    when: { main: { en: 'Selected nights', ru: 'Избранные вечера' }, sub: { en: 'Throughout the season', ru: 'Весь сезон' } },
    showtime: { main: { en: 'Evenings', ru: 'Вечером' }, sub: { en: 'Ask us for the next date', ru: 'Уточните ближайшую дату' } },
    entry: openToAll,
    cta: { en: 'BOOK A TABLE', ru: 'ЗАБРОНИРОВАТЬ СТОЛИК' },
    note: { en: 'Message us on WhatsApp for the next live night.', ru: 'Напишите нам в WhatsApp, чтобы узнать о следующем вечере.' },
  },
];
