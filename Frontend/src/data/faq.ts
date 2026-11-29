import type { Bilingual } from '../i18n/context';
import { site } from './site';

export interface FaqItem {
  question: Bilingual;
  /**
   * `null` = waiting for the restaurant to confirm. Unanswered questions are
   * hidden from the page and from the FAQPage structured data, so nothing
   * guessed ever goes live. Fill in `en` and `ru` to publish one.
   */
  answer: Bilingual | null;
}

const { breakfast, fullMenu } = site.service;

export const faq: FaqItem[] = [
  {
    question: { en: 'What are your opening hours?', ru: 'Когда вы открыты?' },
    answer: {
      en: `We're open every day from 08:00 to 22:00. Breakfast is served until ${breakfast.servedUntil}, and the full menu runs from ${fullMenu.from} until close.`,
      ru: `Мы открыты каждый день с 08:00 до 22:00. Завтраки подаём до ${breakfast.servedUntil}, полное меню — с ${fullMenu.from} до закрытия.`,
    },
  },
  {
    question: { en: 'Where is Seasalt Bistro?', ru: 'Где находится Seasalt Bistro?' },
    answer: {
      en: `${site.address.en}, steps from Unawatuna beach. Use the map at the bottom of this page for directions.`,
      ru: `${site.address.ru}, в нескольких шагах от пляжа Унаватуны. Маршрут — на карте внизу страницы.`,
    },
  },
  {
    question: { en: 'How do I book a table?', ru: 'Как забронировать столик?' },
    answer: {
      en: `Fill in the form on our Reservations page and it opens WhatsApp with your booking ready to send, or message us directly on WhatsApp at ${site.phoneDisplay}. We confirm every booking there.`,
      ru: `Заполните форму на странице бронирования — откроется WhatsApp с готовым сообщением. Или напишите нам в WhatsApp: ${site.phoneDisplay}. Мы подтверждаем каждое бронирование там.`,
    },
  },
  {
    question: { en: 'Can you host large groups and tour buses?', ru: 'Принимаете ли вы большие группы и туристические автобусы?' },
    answer: {
      en: 'Yes. Tables are for up to 14 guests; for 15 or more, use the group booking form on the Reservations page and let us know your arrival time (08:00–21:30) and group or tour name.',
      ru: 'Да. Столики — до 14 гостей; для групп от 15 человек используйте форму группового бронирования и укажите время прибытия (08:00–21:30) и название группы или тура.',
    },
  },
  {
    question: { en: 'Do you serve breakfast?', ru: 'Вы подаёте завтраки?' },
    answer: {
      en: `Yes — breakfast and Italian coffee from ${breakfast.from} until ${breakfast.servedUntil}, including avocado toast, shakshuka, eggs Benedict and smoothie bowls.`,
      ru: `Да — завтраки и итальянский кофе с ${breakfast.from} до ${breakfast.servedUntil}: авокадо-тост, шакшука, яйца Бенедикт, смузи-боулы.`,
    },
  },
  {
    question: { en: 'Do you deliver?', ru: 'Есть ли доставка?' },
    answer: {
      en: 'Yes, order through Uber Eats or PickMe Food — links are on our Menu page.',
      ru: 'Да, через Uber Eats или PickMe Food — ссылки на странице меню.',
    },
  },
  {
    question: { en: 'How is the fresh seafood priced?', ru: 'Как формируется цена на свежие морепродукты?' },
    answer: {
      en: 'Fish and seafood from the canoe are sold at the day price, which depends on the morning catch. Ask your server for today\'s price.',
      ru: 'Рыба и морепродукты из каноэ продаются по цене дня — она зависит от утреннего улова. Уточните цену у официанта.',
    },
  },

  /* ---- Waiting for answers from the restaurant (hidden until filled in) ---- */
  { question: { en: 'Do you have vegetarian and vegan options?', ru: 'Есть ли вегетарианские и веганские блюда?' }, answer: null },
  { question: { en: 'Do you accept card payments?', ru: 'Можно ли оплатить картой?' }, answer: null },
  { question: { en: 'Is there parking?', ru: 'Есть ли парковка?' }, answer: null },
  { question: { en: 'Are children welcome?', ru: 'Можно ли прийти с детьми?' }, answer: null },
  { question: { en: 'Do you serve alcohol?', ru: 'Подаёте ли вы алкоголь?' }, answer: null },
  { question: { en: 'Can you cater for allergies?', ru: 'Учитываете ли вы аллергии?' }, answer: null },
  { question: { en: 'Do I need to book, or can I walk in?', ru: 'Нужно ли бронировать заранее или можно прийти без брони?' }, answer: null },
];

/** Only the questions with confirmed answers. */
export const publishedFaq = faq.filter((f): f is FaqItem & { answer: Bilingual } => f.answer !== null);
