/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Google Maps Embed API key (restrict it to the site's domain in Google Cloud). */
  readonly VITE_GOOGLE_MAPS_API_KEY?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
