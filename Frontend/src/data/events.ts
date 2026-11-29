import type { Bilingual } from '../i18n/context';

/**
 * The event shown in the home page "Events & nights out" section and in its
 * schema.org Event data. Update this when the next event is announced.
 */
export const featuredEvent = {
  name: { en: 'The Devil Dance', ru: 'Танец дьявола' } as Bilingual,
  description: {
    en: "A centuries-old masked dance from Sri Lanka's southern coast. Carved masks, swirling costumes and the thunder of traditional drums — performed live, just a few steps from your table.",
    ru: 'Многовековой танец в масках с южного побережья Шри-Ланки. Резные маски, яркие костюмы и гром традиционных барабанов — вживую, в нескольких шагах от вашего столика.',
  } as Bilingual,
  /** ISO start time in Sri Lanka time (UTC+05:30). */
  startDate: '2026-12-24T20:00:00+05:30',
  /** The three fact tiles: a main line and a smaller second line. */
  when: { main: { en: 'Christmas Eve', ru: 'Канун Рождества' }, sub: { en: 'Thu, 24 December', ru: 'Чт, 24 декабря' } },
  showtime: { main: { en: '20:00', ru: '20:00' }, sub: { en: '8:00 pm', ru: '8 вечера' } },
  entry: { main: { en: 'Open to all', ru: 'Для всех' }, sub: { en: 'No dress code', ru: 'Без дресс-кода' } },
};
