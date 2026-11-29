/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Google Maps Embed API key (restrict it to the site's domain in Google Cloud). */
  readonly VITE_GOOGLE_MAPS_API_KEY?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

/* vite-imagetools: a single resized image (e.g. "photo.webp?w=1200&h=1200&quality=78&fit=cover") */
declare module '*&fit=cover' {
  const src: string;
  export default src;
}
