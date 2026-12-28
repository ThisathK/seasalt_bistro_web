/* Central image registry — every photo the site uses, with a readable name.
   Exported design assets were renamed from their hashes; dishes missing from
   the export were sourced from UI/Images. */

import avocadoToast from '../assets/images/avocado-toast.webp';
import bar from '../assets/images/bar-and-dining-room.webp';
import brownie from '../assets/images/brownie.webp';
import burger from '../assets/images/burger.webp';
import canoeFish from '../assets/images/canoe-fish.webp';
import canoeNight from '../assets/images/canoe-night.webp';
import carbonara from '../assets/images/carbonara.webp';
import chickenSoup from '../assets/images/chicken-soup.webp';
import coachBus from '../assets/images/coach-bus.webp';
import coconutPlantation from '../assets/images/coconut-plantation.webp';
import cooler from '../assets/images/fresh-fruit-cooler.webp';
import coupleDining from '../assets/images/couple-dining.webp';
import crabCurry from '../assets/images/crab-curry.webp';
import seafoodPlatter from '../assets/images/seafood-platter.webp';
import dessertLanterns from '../assets/images/dessert-lanterns.webp';
import devilDance from '../assets/images/devil-dance-performance.webp';
import eggsBenedict from '../assets/images/eggs-benedict.webp';
import flatWhite from '../assets/images/flat-white.webp';
import glazedLobster from '../assets/images/glazed-lobster.webp';
import grilledFishCandlelit from '../assets/images/grilled-fish-candlelit.webp';
import guestCocktail from '../assets/images/guest-cocktail.webp';
import guestsThumbsUp from '../assets/images/guests-thumbs-up.webp';
// Live music night, 28 Dec 2026 — UI/Images/Live music - seasalt bistro/
import guestsCoupleDrinks from '../assets/images/guests-couple-drinks.webp';
import guestPhotoMoment from '../assets/images/guest-photo-moment.webp';
import liveMusicAtTheMic from '../assets/images/live-music-at-the-mic.webp';
import liveMusicDiningRoom from '../assets/images/live-music-dining-room.webp';
import liveMusicDuoCloseup from '../assets/images/live-music-duo-closeup.webp';
import liveMusicDuoEvening from '../assets/images/live-music-duo-evening.webp';
import liveMusicDuoStanding from '../assets/images/live-music-duo-standing.webp';
import liveMusicFullHouse from '../assets/images/live-music-full-house.webp';
import liveMusicPortrait from '../assets/images/live-music-portrait.webp';
import heroDiningRoom from '../assets/images/hero-dining-room.webp';
import liveMusicAcoustic from '../assets/images/live-music-acoustic.webp';
import liveMusicSinger from '../assets/images/live-music-singer.webp';
import lobsterSalad from '../assets/images/lobster-salad.webp';
import lobsterTails from '../assets/images/lobster-tails.webp';
import lobsterThermidor from '../assets/images/lobster-thermidor.webp';
import lobstersHeld from '../assets/images/lobsters-held.webp';
import logo from '../assets/images/seasalt-bistro-logo.webp';
import mahiMahi from '../assets/images/mahi-mahi.webp';
import octopusSalad from '../assets/images/octopus-salad.webp';
import margheritaPizza from '../assets/images/margherita-pizza.webp';
import oceanPoster from '../assets/images/ocean-waves-poster.webp';
import parfait from '../assets/images/parfait.webp';
import prawnCocktail from '../assets/images/prawn-cocktail.webp';
import prawnTacos from '../assets/images/prawn-tacos.webp';
// Full-resolution (2400px) high-quality WebP from UI/Images/Sea salt guests 3.jpeg — sharper than the design export.
import reservationsHero from '../assets/images/reservations-hero.webp';
import seafoodKottu from '../assets/images/seafood-kottu.webp';
import seafoodSalad from '../assets/images/seafood-salad.webp';
import storyBg from '../assets/images/aerial-beach-waves.webp';
import teriyakiBowl from '../assets/images/teriyaki-bowl.webp';
import toddyClayPot from '../assets/images/toddy-clay-pot.webp';
import toddyTapper from '../assets/images/toddy-tapper.webp';
import tunaBowl from '../assets/images/tuna-bowl.webp';
import oceanLoop from '../assets/video/ocean-loop.mp4';

// Square centre crops of the hero photos for phones (see `heroMobile` below).
import heroDiningRoomSquare from '../assets/images/hero-dining-room.webp?w=900&h=900&quality=66&effort=6&format=webp&fit=cover';
import glazedLobsterSquare from '../assets/images/glazed-lobster.webp?w=844&h=844&quality=70&effort=6&format=webp&fit=cover';
import reservationsHeroSquare from '../assets/images/reservations-hero.webp?w=960&h=960&quality=74&effort=6&format=webp&fit=cover';
// Logo at 2× its 72px slot; the 192px original serves 3× screens.
import logo144 from '../assets/images/seasalt-bistro-logo.webp?w=144&h=144&quality=80&effort=6&format=webp&fit=cover';
import canoeNightSquare from '../assets/images/canoe-night.webp?w=900&h=900&quality=68&effort=6&format=webp&fit=cover';

export const img = {
  avocadoToast,
  bar,
  brownie,
  burger,
  canoeFish,
  canoeNight,
  carbonara,
  chickenSoup,
  coachBus,
  coconutPlantation,
  cooler,
  coupleDining,
  crabCurry,
  seafoodPlatter,
  dessertLanterns,
  devilDance,
  eggsBenedict,
  flatWhite,
  glazedLobster,
  grilledFishCandlelit,
  guestCocktail,
  guestsThumbsUp,
  heroDiningRoom,
  guestsCoupleDrinks,
  guestPhotoMoment,
  liveMusicAtTheMic,
  liveMusicDiningRoom,
  liveMusicDuoCloseup,
  liveMusicDuoEvening,
  liveMusicDuoStanding,
  liveMusicFullHouse,
  liveMusicPortrait,
  liveMusicAcoustic,
  liveMusicSinger,
  lobsterSalad,
  lobsterTails,
  lobsterThermidor,
  lobstersHeld,
  logo,
  mahiMahi,
  octopusSalad,
  margheritaPizza,
  oceanPoster,
  parfait,
  prawnCocktail,
  prawnTacos,
  reservationsHero,
  seafoodKottu,
  seafoodSalad,
  storyBg,
  teriyakiBowl,
  toddyClayPot,
  toddyTapper,
  tunaBowl,
};

export const video = { oceanLoop };

/* ---------- Responsive variants (generated at build time by vite-imagetools) ---------- */

/** Smaller re-encodes of every photo, never larger than the original. */
const smallerVariants = import.meta.glob<string>('../assets/images/*.webp', {
  query: { w: '320;480;640;960;1280', withoutEnlargement: '', quality: '72', effort: '6', format: 'webp', as: 'srcset' },
  import: 'default',
  eager: true,
});
const originalUrls = import.meta.glob<string>('../assets/images/*.webp', { import: 'default', eager: true });
const originalSizes = import.meta.glob<{ width: number; height: number }>('../assets/images/*.webp', {
  query: { as: 'meta:width;height' },
  import: 'default',
  eager: true,
});

/** original URL → `srcset` (smaller variants + the untouched original as the largest). */
const srcSets = new Map<string, string>();
/** original URL → intrinsic size, so <img> can reserve its space. */
const sizesByUrl = new Map<string, { width: number; height: number }>();

for (const [file, url] of Object.entries(originalUrls)) {
  const { width, height } = originalSizes[file];
  sizesByUrl.set(url, { width, height });
  const smaller = smallerVariants[file]
    .split(', ')
    .filter((entry) => Number(entry.split(' ')[1].replace('w', '')) < width);
  srcSets.set(url, [...smaller, `${url} ${width}w`].join(', '));
}

/** `srcset` for a photo from `img`, or undefined for anything else. */
export function srcSetFor(src: string): string | undefined {
  return srcSets.get(src);
}

/** Intrinsic width/height of a photo from `img`. */
export function sizeOf(src: string): { width: number; height: number } | undefined {
  return sizesByUrl.get(src);
}

/** `src`, `srcSet` and `sizes` for an <img>; `sizes` describes its rendered width. */
export function responsive(src: string, sizes: string) {
  return { src, srcSet: srcSetFor(src), sizes };
}

/** Logo `srcset` for its 64–72px slot. */
export const logoSrcSet = `${logo144} 144w, ${logo} 192w`;

/** Phone-sized square crops of the hero photos, used below 520px wide. */
export const heroMobile = new Map<string, string>([
  [heroDiningRoom, heroDiningRoomSquare],
  [glazedLobster, glazedLobsterSquare],
  [reservationsHero, reservationsHeroSquare],
  [canoeNight, canoeNightSquare],
]);
