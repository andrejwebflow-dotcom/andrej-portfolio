/** Facts for structured data (JSON-LD) that have no field in the Studio. */
export const PERSON_ADDRESS = {
  addressLocality: 'Banja Luka',
  addressCountry: 'BA',
} as const;

/** Fallback share image in /public, used when Site settings > SEO has no image. */
export const DEFAULT_OG_IMAGE = {
  path: '/og-image.png',
  width: 1200,
  height: 630,
  alt: 'Andrej Jović, frontend developer. Webflow, Astro and Sanity.',
} as const;
