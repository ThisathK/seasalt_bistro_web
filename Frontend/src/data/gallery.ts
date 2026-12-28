import type { Bilingual } from '../i18n/context';
import { img } from './images';

export interface GalleryPhoto {
  src: string;
  alt: string;
  /** CSS object-position for cropped spots (home grid, lightbox ignores it). */
  position?: string;
}

export interface GalleryGroup {
  id: string;
  title: Bilingual;
  intro: Bilingual;
  photos: GalleryPhoto[];
}

/** The full /gallery page, one block per group. */
export const galleryGroups: GalleryGroup[] = [
  {
    id: 'live-music',
    title: { en: 'Live music', ru: 'Живая музыка' },
    intro: {
      en: 'Acoustic sets under the woven lanterns — a full house and a song for every table.',
      ru: 'Акустические вечера под плетёными фонарями — полный зал и песня для каждого стола.',
    },
    photos: [
      { src: img.liveMusicFullHouse, alt: 'A full dining room watching an acoustic duo play under the woven lanterns' },
      { src: img.liveMusicPortrait, alt: 'The acoustic duo playing behind a lantern-lit dining room' },
      { src: img.liveMusicDuoCloseup, alt: 'A guitarist in a red hoodie singing beside his bandmate' },
      { src: img.liveMusicDiningRoom, alt: 'Guests at dinner while the duo plays by the bar' },
      { src: img.liveMusicDuoStanding, alt: 'The duo standing with their guitars at the front of the restaurant' },
      { src: img.liveMusicDuoEvening, alt: 'Two musicians singing and playing guitar in the evening light' },
      { src: img.liveMusicAtTheMic, alt: 'A guitarist singing into the microphone during an acoustic set' },
      { src: img.liveMusicAcoustic, alt: 'Black-and-white portrait of a guitarist mid-song' },
      { src: img.liveMusicSinger, alt: 'A singer performing at Seasalt Bistro' },
    ],
  },
  {
    id: 'guests',
    title: { en: 'Our guests', ru: 'Наши гости' },
    intro: {
      en: 'Long dinners, cold drinks and good company, just across the road from the beach.',
      ru: 'Долгие ужины, холодные напитки и хорошая компания — через дорогу от пляжа.',
    },
    photos: [
      { src: img.guestsThumbsUp, alt: 'A group of guests giving a thumbs up at dinner' },
      { src: img.reservationsHero, alt: 'A guest smiling across the table under the string lights' },
      { src: img.guestsCoupleDrinks, alt: 'A couple sharing drinks at a timber table' },
      { src: img.coupleDining, alt: 'A couple dining under the lanterns' },
      { src: img.guestPhotoMoment, alt: 'A guest taking a photo of the evening on her phone' },
      { src: img.lobstersHeld, alt: 'Fresh rock lobsters held up outside Seasalt Bistro' },
    ],
  },
  {
    id: 'food',
    title: { en: 'From the kitchen', ru: 'С нашей кухни' },
    intro: {
      en: 'The morning catch, Sri Lankan classics and a few sweet endings.',
      ru: 'Утренний улов, шри-ланкийская классика и немного сладкого.',
    },
    photos: [
      { src: img.seafoodPlatter, alt: 'A seafood platter of grilled prawns, jumbo prawns and calamari with lemon' },
      { src: img.grilledFishCandlelit, alt: 'Grilled fish served at a candlelit table under string lights' },
      { src: img.lobsterThermidor, alt: 'Lobster thermidor' },
      { src: img.glazedLobster, alt: 'Glazed lobster with sweetcorn and herbs' },
      { src: img.canoeFish, alt: 'Fresh parrotfish, snapper and reef fish on ice in the seafood canoe' },
      { src: img.octopusSalad, alt: 'Octopus salad' },
      { src: img.tunaBowl, alt: 'Tuna sunshine bowl' },
      { src: img.prawnTacos, alt: 'Prawn tacos' },
      { src: img.crabCurry, alt: 'Sri Lankan crab curry' },
      { src: img.seafoodSalad, alt: 'Seafood salad on a timber table' },
      { src: img.toddyClayPot, alt: 'Fresh coconut toddy in a clay pot' },
      { src: img.cooler, alt: 'A fresh fruit cooler with a lime twist' },
      { src: img.dessertLanterns, alt: 'Dessert served under the lantern-lit dining room' },
      { src: img.brownie, alt: 'Chocolate dessert with ice cream' },
    ],
  },
];
