import type { Bilingual } from '../i18n/context';

/** WhatsApp number in international format, digits only (94 = Sri Lanka). Every WhatsApp link uses this. */
const WHATSAPP_NUMBER = '94773880068';

/** Contact details. */
export const site = {
  name: 'Seasalt Bistro',
  phoneDisplay: '+94 77 388 0068',
  phoneHref: 'tel:+94773880068',
  whatsappNumber: WHATSAPP_NUMBER,
  address: { en: 'Gurukandage Watta, Unawatuna, Sri Lanka', ru: 'Ганахена, Унаватуна, Шри-Ланка' } as Bilingual,
  hours: { en: 'Daily, 08:00 – 23:00', ru: 'Ежедневно, 08:00 – 23:00' } as Bilingual,
  /**
   * Bookable time windows for the table form (24h "HH:MM").
   * Open 08:00–23:00; breakfast is served until 11:00, then the full menu.
   * `last` is the latest arrival we accept for that menu.
   */
  service: {
    breakfast: { from: '08:00', last: '10:30', servedUntil: '11:00' },
    fullMenu: { from: '11:00', last: '22:30', servedUntil: '23:00' },
  },
  /** Restaurant location (Unawatuna). */
  location: { lat: 6.008183022159674, lng: 80.25250773788174 },
  social: {
    instagram: 'https://www.instagram.com/seasalt.bistro?avpt=ZnZmdXRzc3Bram0x&utm_source=qr',
    facebook: 'https://www.facebook.com/share/1FnjmR4R9Y/?mibextid=wwXIfr',
    whatsapp: `https://wa.me/${WHATSAPP_NUMBER}`,
  },
  delivery: {
    uberEats: 'https://www.ubereats.com/lk/store/sea-salt-bistro-galle/qLxblDdFVCOgKEVN_xvQUg?diningMode=DELIVERY&ps=1&surfaceName=',
    pickMe: 'https://pickme-app-sl.onelink.me/Fore?af_xp=custom&pid=custom&deep_link_value=outletDetailScreen&af_dp=afpickmesl%3A%2F%2F&merchant_id=56553&service_code=FOOD_DELIVERY&route_type=food_and_market&route=outletDetailScreen',
  },
};

/** Social / messaging links, in display order. `brand` = full-colour icon from UI/Icons. */
export const socialLinks: { label: string; href: string; brand: 'instagram' | 'facebook' | 'whatsapp' }[] = [
  { label: 'Instagram', href: site.social.instagram, brand: 'instagram' },
  { label: 'Facebook', href: site.social.facebook, brand: 'facebook' },
  { label: 'WhatsApp', href: site.social.whatsapp, brand: 'whatsapp' },
];

export interface NavItem {
  to: string;
  label: Bilingual;
}

/** Main header navigation. */
export const headerNav: NavItem[] = [
  { to: '/menu', label: { en: 'MENU', ru: 'МЕНЮ' } },
  { to: '/#story', label: { en: 'OUR STORY', ru: 'О НАС' } },
  { to: '/#gallery', label: { en: 'GALLERY', ru: 'ГАЛЕРЕЯ' } },
  { to: '/#reviews', label: { en: 'GUESTS', ru: 'ОТЗЫВЫ' } },
  { to: '/#visit', label: { en: 'VISIT', ru: 'КОНТАКТЫ' } },
];

/** Footer navigation. */
export const footerNav: NavItem[] = [
  { to: '/menu', label: { en: 'MENU', ru: 'МЕНЮ' } },
  { to: '/#canoe', label: { en: 'SEAFOOD CANOE', ru: 'РЫБНОЕ КАНОЭ' } },
  { to: '/#story', label: { en: 'OUR STORY', ru: 'О НАС' } },
  { to: '/#mornings', label: { en: 'MORNINGS', ru: 'ЗАВТРАКИ' } },
  { to: '/#gallery', label: { en: 'GALLERY', ru: 'ГАЛЕРЕЯ' } },
  { to: '/#reviews', label: { en: 'REVIEWS', ru: 'ОТЗЫВЫ' } },
  { to: '/reservations', label: { en: 'RESERVATIONS', ru: 'БРОНИРОВАНИЕ' } },
];

/** Format an LKR price the way the design does: "LKR 12,000" / "12 000 LKR". */
export function lkr(amount: string): Bilingual {
  return { en: `LKR ${amount}`, ru: `${amount.replace(/,/g, ' ')} LKR` };
}

export const DAY_PRICE: Bilingual = { en: 'Day price', ru: 'Цена дня' };

const coords = `${site.location.lat},${site.location.lng}`;

/** Google Maps turn-by-turn directions to the restaurant. */
/** Seasalt Bistro on Google Maps, opened on the Reviews tab (where "Write a review" is). */
export const googleReviewsUrl =
  'https://www.google.com/maps/place/Seasalt+Bistro/@6.0079803,80.2525292,17z/data=!4m8!3m7!1s0x3ae173002a8bd9c5:0xaf74eaba2ec38a30!8m2!3d6.0079803!4d80.2525292!9m1!1b1!16s%2Fg%2F11wj6w661k';

export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${coords}`;

/** Google Maps Embed API (view mode) URL, or null when no API key is configured. */
export function mapEmbedUrl(zoom = 16): string | null {
  const key = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
  if (!key) return null;
  return `https://www.google.com/maps/embed/v1/view?key=${encodeURIComponent(key)}&center=${coords}&zoom=${zoom}`;
}

export function whatsappLink(message: string): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
