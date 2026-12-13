import type { Bilingual } from '../i18n/context';
import { img } from './images';

/** Item price in LKR (e.g. "2,000"), or 'DAY' for market price. */
export type MenuPrice = string | 'DAY';

export interface MenuItem {
  name: string;
  description?: string;
  price: MenuPrice;
}

export interface MenuCategory {
  id: string;
  title: Bilingual;
  note?: Bilingual;
  image?: { src: string; alt: string; position: string };
  items: MenuItem[];
  extras?: string;
}

const item = (name: string, description: string, price: MenuPrice): MenuItem =>
  description ? { name, description, price } : { name, price };

export const menuCategories: MenuCategory[] = [
  {
    id: 'breakfast',
    title: { en: 'Breakfast', ru: 'Завтрак' },
    note: { en: 'Served until 11:00', ru: 'До 11:00' },
    image: { src: img.eggsBenedict, alt: 'Eggs Benedict with tomato', position: '50% 55%' },
    items: [
      item('English Breakfast', 'Tea or coffee, fried egg, sausages or bacon, grilled tomato, bread', '2,000'),
      item('Avocado Toast', 'Brown bread, mashed avocado, two poached eggs', '2,000'),
      item('Shakshuka', 'Onions, bell pepper, eggs, herbs, with bread', '2,200'),
      item('Eggs Benedict', 'Bread, two poached eggs, hollandaise', '1,700'),
      item('American Pancakes', 'Passion sauce, chocolate or strawberry, ice cream or curd', '1,800'),
      item('Mango Smoothie Bowl', 'Coconut cream, frozen mango, granola', '2,100'),
      item('Banana Smoothie with Chia Pudding', '', '1,600'),
    ],
    extras: 'Extras — hollandaise 500 · garlic butter mushroom 650 · tomato basil salsa 400 · curd 600 · ice cream 500',
  },
  {
    id: 'coffee',
    title: { en: 'Italian Coffee', ru: 'Итальянский кофе' },
    note: { en: 'Hot', ru: 'Горячий' },
    image: { src: img.flatWhite, alt: 'Flat white with latte art', position: '50% 55%' },
    items: [
      item('Espresso', '', '650'),
      item('Double Espresso', '', '850'),
      item('Americano', '', '700'),
      item('Cappuccino', '', '950'),
      item('Caffè Latte', '', '1,000'),
      item('Flat White', '', '950'),
      item('Mocha', '', '1,200'),
      item('Caramel Latte', '', '1,200'),
      item('Vanilla Latte', '', '1,150'),
      item('Hazelnut Latte', '', '1,250'),
    ],
  },
  {
    id: 'appetizers',
    title: { en: 'Appetizers', ru: 'Закуски' },
    image: { src: img.prawnCocktail, alt: 'Prawn cocktail', position: '50% 40%' },
    items: [
      item('Prawn Cocktail', '', '1,850'),
      item('Tempura Prawns', '', '1,800'),
      item('Home-made Potato Chips', '', '1,000'),
      item('Tuna Sashimi', '', '1,600'),
      item('Tuna Tartare', '', '1,600'),
      item('Vegetable Pakora', '', '1,000'),
      item('Bruschetta', '', '1,200'),
      item('Shrimp & Avocado Tostada Bites', '', '1,800'),
    ],
  },
  {
    id: 'soups',
    title: { en: 'Soups', ru: 'Супы' },
    note: { en: 'Served with French bread', ru: 'С французским хлебом' },
    image: { src: img.chickenSoup, alt: 'Cream of chicken soup', position: '50% 50%' },
    items: [
      item('Chicken Cream Soup', 'Onion, garlic, herbs, cream', '1,800'),
      item('Tom Yum Soup', 'Seafood, lemongrass, coriander, coconut milk', '1,900'),
      item('Hungarian Goulash', 'Beef, paprika, tomato, potato', '2,200'),
      item('Seafood Soup', 'Seafood, herbs, garlic, spring onion', '1,900'),
      item('Pumpkin Soup', 'Onion, garlic, herbs', '1,200'),
    ],
  },
  {
    id: 'salads',
    title: { en: 'Salads', ru: 'Салаты' },
    image: { src: img.seafoodSalad, alt: 'Grilled seafood salad', position: '50% 100%' },
    items: [
      item('Prawn Mango Salsa', '', '2,100'),
      item('Prawn Avocado Salsa', '', '2,200'),
      item('Greek Salad', '', '1,650'),
      item('Niçoise Salad with Tuna', '', '1,800'),
      item('Caesar with Chicken', '', '2,200'),
      item('Octopus Salad', '', '2,300'),
      item('Creamy Coleslaw', '', '1,600'),
      item('Lobster Salad', '', 'DAY'),
    ],
  },
  {
    id: 'mains',
    title: { en: 'Main Course', ru: 'Основные блюда' },
    image: { src: img.lobsterThermidor, alt: 'Lobster thermidor with rice and salad', position: '50% 55%' },
    items: [
      item('Tuna Steak', 'Yellowfin 250g, mashed potato, salad, garlic lime butter cream', '2,950'),
      item('Grilled Mahi Mahi', 'Mahi mahi 250g, mashed potato, salad, garlic lime butter cream', '3,000'),
      item('Grilled Prawns', 'Tiger prawns 250g, salad, home-made chips, garlic lime butter', '2,900'),
      item('Grilled Calamari', 'Calamari 250g, salad, chips or rice, garlic lime butter', '2,900'),
      item('Grilled Octopus', 'Octopus 250g, salad, garlic butter rice, teriyaki sauce', '3,200'),
      item('Chilli Crab with Wood Oven Bread', 'Bell pepper, tomato, savoury crab sauce', '3,000'),
      item('Lagoon Prawn Curry with Wood Oven Bread', 'Local herbs, garlic, onion', '4,500'),
      item('Lobster Thermidor', 'Lobster 500g, mozzarella, cream cheese butter, salad, garlic butter rice', '12,000'),
      item('Hawaiian Chicken', 'Served with rice and salad', '2,600'),
      item('Grilled Chicken', 'Mashed potato, grilled vegetables', '2,800'),
      item('Mongolian Beef', 'Served with salad and rice', '3,500'),
      item('Grilled Beef', 'Mashed potato, grilled vegetables', '3,400'),
      item('Coco Jambo', 'Prawns in fresh coconut milk, saffron rice, seasonal salad', '2,900'),
      item('Pirates of Calamari', 'Calamari in coconut cream & garlic, lemon rice, salad', '2,900'),
    ],
  },
  {
    id: 'curry',
    title: { en: 'Sri Lankan Curry with Rice', ru: 'Шри-ланкийское карри с рисом' },
    image: { src: img.crabCurry, alt: 'Crab curry with rice and coconut sambol', position: '50% 72%' },
    items: [
      item('Mixed Vegetable Curry & Coconut Sambol', '', '1,900'),
      item('Crab Curry & Coconut Sambol', 'Crab, lemongrass, coriander, coconut milk', '2,800'),
      item('Fish Curry', 'Fish, onion, garlic, herbs', '2,600'),
      item('Prawn Curry & Onion Sambol', '', '2,800'),
    ],
  },
  {
    id: 'kottu',
    title: { en: 'Kottu · Rice · Noodles', ru: 'Котту · Рис · Лапша' },
    image: { src: img.seafoodKottu, alt: 'Seafood kottu with prawns', position: '50% 50%' },
    items: [item('Vegetable', '', '1,600'), item('Chicken', '', '2,000'), item('Seafood', '', '2,800'), item('Sea Salt Special Mix', '', '3,200')],
  },
  {
    id: 'bowls',
    title: { en: 'Healthy Bowls', ru: 'Полезные боулы' },
    image: { src: img.tunaBowl, alt: 'Tuna Sunshine Bowl with mango, avocado and fresh greens', position: '50% 70%' },
    items: [
      item('Teriyaki Chicken Bowl', 'Red rice, cucumber, mango, avocado, honey mustard', '2,800'),
      item('Prawn Bowl', 'Barley, prawns, avocado, passion fruit mango sauce', '3,000'),
      item('Tuna Sunshine Bowl', 'Barley, tuna, mango, avocado, gherkin', '2,800'),
    ],
    extras: 'Add — bacon 350 · sausages 200 · tuna 200 · chicken 250 · prawns 300 · sauces 200–500',
  },
  {
    id: 'pasta',
    title: { en: 'Pasta', ru: 'Паста' },
    image: { src: img.carbonara, alt: 'Spaghetti carbonara', position: '50% 60%' },
    items: [
      item('Spaghetti Carbonara', '', '2,800'),
      item('Creamy Chicken Penne', '', '2,600'),
      item('Penne Arrabbiata', '', '2,400'),
      item('Seafood Spaghetti', '', '2,700'),
    ],
  },
  {
    id: 'mexican',
    title: { en: 'Mexican', ru: 'Мексиканская кухня' },
    image: { src: img.prawnTacos, alt: 'Prawn tacos', position: '50% 50%' },
    items: [
      item('Prawn Tacos', '', '2,400'),
      item('Chicken Tacos', '', '2,200'),
      item('Beef Tacos', '', '2,600'),
      item('Octopus Tacos', '', '2,600'),
      item('Chicken Bacon Avocado Wrap', '', '2,100'),
      item('Prawn Avocado Wrap', '', '2,200'),
      item('Grilled Chicken Shawarma', 'With lemon yoghurt sauce', '2,100'),
      item('Beef Shawarma', 'With lemon yoghurt sauce', '2,600'),
    ],
  },
  {
    id: 'burgers',
    title: { en: 'Burgers', ru: 'Бургеры' },
    note: { en: 'With chips & salad', ru: 'С фри и салатом' },
    image: { src: img.burger, alt: 'Burger with chips and salad', position: '50% 68%' },
    items: [item('Crispy Chicken Burger', '', '2,400'), item('Beef Burger', '', '2,900'), item('Crispy Veg Burger', '', '1,700')],
  },
  {
    id: 'pizza',
    title: { en: 'Pizza', ru: 'Пицца' },
    note: { en: '13 inch', ru: '13 дюймов' },
    image: { src: img.margheritaPizza, alt: 'Margherita pizza', position: '50% 50%' },
    items: [
      item('Margherita', '', '2,000'),
      item('Hawaiian', '', '3,600'),
      item('BBQ Chicken', '', '2,900'),
      item('BBQ Prawn', '', '3,600'),
      item('Four Cheese', '', '3,200'),
      item('Seafood', '', '3,800'),
      item('Sea Salt Meat Lovers', '', '4,200'),
    ],
  },
  {
    id: 'desserts',
    title: { en: 'Desserts with Ice Cream', ru: 'Десерты с мороженым' },
    image: { src: img.brownie, alt: 'Chocolate brownie with ice cream', position: '50% 80%' },
    items: [item('Chocolate Brownie', '', '1,450'), item('Grilled Pineapple', '', '1,250'), item('Banana Fritters', '', '1,200')],
  },
];
