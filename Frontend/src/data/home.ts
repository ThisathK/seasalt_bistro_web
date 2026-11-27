import type { Bilingual } from '../i18n/context';
import { img } from './images';
import { DAY_PRICE, lkr } from './site';

/* ---------- Home › "The Menu" preview ---------- */

export type DishCategory = 'sea' | 'grill' | 'salads' | 'desserts';

export const dishTabs: { id: DishCategory; label: Bilingual }[] = [
  { id: 'sea', label: { en: 'From the Sea', ru: 'Морепродукты' } },
  { id: 'grill', label: { en: 'Grill', ru: 'Гриль' } },
  { id: 'salads', label: { en: 'Salads', ru: 'Салаты' } },
  { id: 'desserts', label: { en: 'Desserts', ru: 'Десерты' } },
];

export interface Dish {
  categories: DishCategory[];
  name: Bilingual;
  description: Bilingual;
  price: Bilingual;
  image: string;
  imagePosition?: string;
  /** Extra zoom used in the design to crop some photos tighter. */
  imageScale?: number;
  badge?: { label: Bilingual; tone: 'apricot' | 'teal' };
}

export const dishes: Dish[] = [
  {
    categories: ['sea'],
    name: { en: 'Lobster Thermidor', ru: 'Лобстер Термидор' },
    description: { en: 'Lobster 500g, mozzarella, salad, garlic butter rice', ru: 'Лобстер 500 г, моцарелла, салат, рис с чесночным маслом' },
    price: lkr('12,000'),
    image: img.lobsterThermidor,
    badge: { label: { en: 'SIGNATURE', ru: 'ФИРМЕННОЕ' }, tone: 'apricot' },
  },
  {
    categories: ['sea'],
    name: { en: 'Seafood Sizzler for Two', ru: 'Сизлер с морепродуктами на двоих' },
    description: { en: 'Fish, crab, prawns, calamari, jumbo prawns, sides', ru: 'Рыба, краб, креветки, кальмар, гарниры' },
    price: lkr('13,000'),
    image: img.crabPrawnPlatter,
    badge: { label: { en: 'SEA SALT SPECIAL', ru: 'SEA SALT SPECIAL' }, tone: 'teal' },
  },
  {
    categories: ['sea', 'grill'],
    name: { en: 'Grilled Mahi Mahi', ru: 'Махи-махи на гриле' },
    description: { en: 'Mahi mahi steak 250g, salad, garlic lime butter', ru: 'Стейк махи-махи 250 г, салат, чесночно-лаймовое масло' },
    price: lkr('3,000'),
    image: img.mahiMahi,
  },
  {
    categories: ['sea', 'salads'],
    name: { en: 'Lobster Salad', ru: 'Салат с лобстером' },
    description: { en: 'Lobster, mango, sweetcorn, tomato', ru: 'Лобстер, манго, кукуруза, томаты' },
    price: DAY_PRICE,
    image: img.lobsterSalad,
  },
  {
    categories: ['sea', 'salads'],
    name: { en: 'Tuna Sunshine Bowl', ru: 'Боул с тунцом' },
    description: { en: 'Tuna, mango, avocado, barley, gherkin', ru: 'Тунец, манго, авокадо, перловка, корнишоны' },
    price: lkr('2,800'),
    image: img.tunaBowl,
  },
  {
    categories: ['sea', 'salads'],
    name: { en: 'Octopus Salad', ru: 'Салат с осьминогом' },
    description: { en: 'Grilled octopus, leaves, herbs', ru: 'Осьминог на гриле, зелень, травы' },
    price: lkr('2,300'),
    image: img.seafoodSalad,
    imagePosition: '50% 100%',
    imageScale: 1.35,
  },
  {
    categories: ['sea', 'grill'],
    name: { en: 'Grilled Lobster Tails', ru: 'Хвосты лобстера на гриле' },
    description: { en: 'Garlic butter, rice, slaw, fries', ru: 'Чесночное масло, рис, коул-слоу, фри' },
    price: DAY_PRICE,
    image: img.lobsterTails,
  },
  {
    categories: ['sea'],
    name: { en: 'Crab Curry & Sambol', ru: 'Карри из краба с самболом' },
    description: { en: 'Crab, lemongrass, coconut milk, rice', ru: 'Краб, лемонграсс, кокосовое молоко, рис' },
    price: lkr('2,800'),
    image: img.crabCurry,
  },
  {
    categories: ['grill', 'salads'],
    name: { en: 'Teriyaki Chicken Bowl', ru: 'Боул с курицей терияки' },
    description: { en: 'Red rice, mango, avocado, honey mustard', ru: 'Красный рис, манго, авокадо, медово-горчичный соус' },
    price: lkr('2,800'),
    image: img.teriyakiBowl,
  },
  {
    categories: ['grill'],
    name: { en: 'Beef Burger', ru: 'Бургер с говядиной' },
    description: { en: 'Served with chips & salad', ru: 'С картофелем фри и салатом' },
    price: lkr('2,900'),
    image: img.burger,
  },
  {
    categories: ['desserts'],
    name: { en: 'Chocolate Brownie', ru: 'Шоколадный брауни' },
    description: { en: 'Warm brownie with ice cream', ru: 'Тёплый брауни с мороженым' },
    price: lkr('1,450'),
    image: img.brownie,
  },
  {
    categories: ['desserts'],
    name: { en: 'Seasalt Parfait', ru: 'Парфе Seasalt' },
    description: { en: 'Layered cream, biscuit crumb', ru: 'Нежный крем, бисквитная крошка' },
    price: { en: 'LKR [PRICE]', ru: '[ЦЕНА] LKR' },
    image: img.parfait,
  },
];

/* ---------- Home › Mornings ---------- */

export interface SimplePrice {
  name: Bilingual;
  price: string;
}

export const coffee: SimplePrice[] = [
  { name: { en: 'Espresso', ru: 'Эспрессо' }, price: '650' },
  { name: { en: 'Americano', ru: 'Американо' }, price: '700' },
  { name: { en: 'Cappuccino', ru: 'Капучино' }, price: '950' },
  { name: { en: 'Flat white', ru: 'Флэт уайт' }, price: '950' },
  { name: { en: 'Caffè latte', ru: 'Латте' }, price: '1,000' },
  { name: { en: 'Mocha', ru: 'Мокко' }, price: '1,200' },
];

export const breakfast: SimplePrice[] = [
  { name: { en: 'English breakfast', ru: 'Английский завтрак' }, price: '2,000' },
  { name: { en: 'Avocado toast', ru: 'Тост с авокадо' }, price: '2,000' },
  { name: { en: 'Shakshuka', ru: 'Шакшука' }, price: '2,200' },
  { name: { en: 'Eggs Benedict', ru: 'Яйца Бенедикт' }, price: '1,700' },
  { name: { en: 'American pancakes', ru: 'Американские панкейки' }, price: '1,800' },
  { name: { en: 'Mango smoothie bowl', ru: 'Смузи-боул с манго' }, price: '2,100' },
];

/* ---------- Home › Guest Notes (verbatim Google Maps reviews) ---------- */

export interface GuestReview {
  author: string;
  /** e.g. "Local Guide" as shown on Google Maps. */
  badge?: string;
  rating: number;
  text: string;
  source: 'Google';
}

export const guestReviews: GuestReview[] = [
  {
    author: 'Emma Gillespie',
    badge: 'Local Guide',
    rating: 5,
    text: 'Amazing restaurant! The food was so fresh, we enjoyed the curry and kottu. The staff are very friendly and welcoming. I would recommend coming here if you are in Unawatuna 🤗',
    source: 'Google',
  },
  {
    author: 'Rachel King',
    badge: 'Local Guide',
    rating: 5,
    text: 'Lovely meal, friendly staff, asked us if we wanted to play music after our meal when we were the last left in the restaurant. Nice interior, can accommodate various group sizes',
    source: 'Google',
  },
];
