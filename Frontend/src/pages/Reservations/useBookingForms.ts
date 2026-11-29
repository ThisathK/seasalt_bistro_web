import { useMemo, useState, useSyncExternalStore } from 'react';
import { site, whatsappLink } from '../../data/site';
import type { Bilingual, Lang } from '../../i18n/context';

/** Which menu the guest is coming for: breakfast (mornings) or the full menu (rest of the day). */
export type Meal = 'breakfast' | 'fullMenu';

/** Sensible starting time when a menu is picked. */
const DEFAULT_TIME: Record<Meal, string> = { breakfast: '09:00', fullMenu: '19:00' };

/** Is a "HH:MM" time inside the bookable window for that menu? */
export function inServiceWindow(meal: Meal, time: string): boolean {
  const w = site.service[meal];
  return time >= w.from && time <= w.last;
}

/** Group arrivals: any time the restaurant is open for bookings (first breakfast → last full-menu table). */
const GROUP_WINDOW = { from: site.service.breakfast.from, last: site.service.fullMenu.last };

export type BookingField = 'date' | 'time' | 'name';
export type BookingErrors = Partial<Record<BookingField, Bilingual>>;

const MSG = {
  noDate: { en: 'Please choose a date', ru: 'Выберите дату' },
  pastDate: { en: 'That date has already passed', ru: 'Эта дата уже прошла' },
  noTime: { en: 'Please choose a time', ru: 'Выберите время' },
};

function dateError(date: string): Bilingual | undefined {
  if (!date) return MSG.noDate;
  if (date < todayISO()) return MSG.pastDate;
  return undefined;
}

/**
 * Errors stay hidden until the guest first tries to continue; after that they
 * update live as fields are fixed.
 */
function useSubmitGate(errors: BookingErrors) {
  const [attempted, setAttempted] = useState(false);
  const valid = Object.keys(errors).length === 0;
  return {
    valid,
    shownErrors: attempted ? errors : {},
    /** Reveal errors; returns the invalid fields (empty array = good to go). */
    attempt: (): BookingField[] => {
      setAttempted(true);
      return Object.keys(errors) as BookingField[];
    },
  };
}

/** Drop undefined entries so an empty object means "valid". */
function compact(errors: Record<BookingField, Bilingual | undefined>): BookingErrors {
  return Object.fromEntries(Object.entries(errors).filter(([, v]) => v)) as BookingErrors;
}

export const QUICK_SIZES = [2, 4, 6, 8, 10];
export const GROUP_SIZES = ['15', '20', '30', '40+'];
export const MAX_TABLE_GUESTS = 14;

/** Today's date as YYYY-MM-DD (local time) — the earliest bookable date. */
export function todayISO(): string {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}

const noSubscribe = () => () => {};

/**
 * Today's date for the date pickers' `min`. Empty in the prerendered HTML
 * (built on another day), filled in as soon as the page hydrates.
 */
export function useToday(): string {
  return useSyncExternalStore(noSubscribe, todayISO, () => '');
}

/* ---------- Table booking (up to 14 guests) ---------- */

export function useTableBooking(lang: Lang) {
  const [size, setSize] = useState(2);
  const [date, setDate] = useState('');
  const [meal, setMealState] = useState<Meal>('fullMenu');
  const [time, setTime] = useState(DEFAULT_TIME.fullMenu);
  const [name, setName] = useState('');
  const [notes, setNotes] = useState('');

  /** Switch menu; keep the chosen time if it still fits, otherwise reset to that menu's default. */
  const setMeal = (next: Meal) => {
    setMealState(next);
    setTime((t) => (t && inServiceWindow(next, t) ? t : DEFAULT_TIME[next]));
  };

  const timeOutOfRange = !!time && !inServiceWindow(meal, time);
  const w = site.service[meal];

  const errors = compact({
    date: dateError(date),
    name: name.trim() ? undefined : { en: 'Please add a name for the booking', ru: 'Укажите имя для брони' },
    time: !time
      ? MSG.noTime
      : timeOutOfRange
        ? { en: `Please choose a time between ${w.from} and ${w.last}.`, ru: `Выберите время с ${w.from} до ${w.last}.` }
        : undefined,
  });
  const gate = useSubmitGate(errors);

  const message = useMemo(() => {
    const ru = lang === 'ru';
    const d = date || (ru ? '[дата]' : '[date]');
    const tm = time || (ru ? '[время]' : '[time]');
    const nm = name || (ru ? '[имя]' : '[name]');
    const mealLabel = meal === 'breakfast' ? (ru ? 'завтрак' : 'breakfast') : ru ? 'основное меню' : 'full menu';
    return ru
      ? `Здравствуйте, Seasalt Bistro! Хочу забронировать столик на ${size} чел.\n*Дата:* ${d}\n*Время:* ${tm} (${mealLabel})\n*Имя:* ${nm}${notes ? `\n*Пожелания:* ${notes}` : ''}`
      : `Hello Seasalt Bistro! I would like to reserve a table for ${size} ${size === 1 ? 'guest' : 'guests'}.\n*Date:* ${d}\n*Time:* ${tm} (${mealLabel})\n*Name:* ${nm}${notes ? `\n*Requests:* ${notes}` : ''}`;
  }, [lang, size, date, meal, time, name, notes]);

  return {
    size,
    setSize,
    increment: () => setSize((s) => Math.min(MAX_TABLE_GUESTS, s + 1)),
    decrement: () => setSize((s) => Math.max(1, s - 1)),
    date,
    setDate,
    meal,
    setMeal,
    time,
    setTime,
    timeOutOfRange,
    errors: gate.shownErrors,
    valid: gate.valid,
    attempt: gate.attempt,
    name,
    setName,
    notes,
    setNotes,
    message,
    link: whatsappLink(message),
  };
}

/* ---------- Group / coach booking (15–40+) ---------- */

export function useGroupBooking(lang: Lang) {
  const [size, setSize] = useState('20');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [name, setName] = useState('');
  const [notes, setNotes] = useState('');

  const errors = compact({
    date: dateError(date),
    time: !time
      ? MSG.noTime
      : time < GROUP_WINDOW.from || time > GROUP_WINDOW.last
        ? {
            en: `We can seat groups between ${GROUP_WINDOW.from} and ${GROUP_WINDOW.last}.`,
            ru: `Группы принимаем с ${GROUP_WINDOW.from} до ${GROUP_WINDOW.last}.`,
          }
        : undefined,
    name: name.trim() ? undefined : { en: 'Please add your group or tour name', ru: 'Укажите название группы или тура' },
  });
  const gate = useSubmitGate(errors);

  const message = useMemo(() => {
    const ru = lang === 'ru';
    const d = date || (ru ? '[дата]' : '[date]');
    const tm = time || (ru ? '[время]' : '[time]');
    const nm = name || (ru ? '[название группы]' : '[group name]');
    return ru
      ? `Здравствуйте, Seasalt Bistro! Запрос групповой брони.\n*Гостей:* ${size}\n*Дата:* ${d}\n*Прибытие:* около ${tm}\n*Группа / тур:* ${nm}${notes ? `\n*Детали:* ${notes}` : ''}`
      : `Hello Seasalt Bistro! Group booking request.\n*Guests:* ${size}\n*Date:* ${d}\n*Arriving around:* ${tm}\n*Group / tour:* ${nm}${notes ? `\n*Details:* ${notes}` : ''}`;
  }, [lang, size, date, time, name, notes]);

  return {
    size,
    setSize,
    date,
    setDate,
    time,
    setTime,
    name,
    setName,
    notes,
    setNotes,
    errors: gate.shownErrors,
    valid: gate.valid,
    attempt: gate.attempt,
    window: GROUP_WINDOW,
    message,
    link: whatsappLink(message),
  };
}
