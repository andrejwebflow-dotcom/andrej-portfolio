// @ts-check
import { defineConfig, envField, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { loadEnv } from 'vite';
import { HANKEN_WEIGHT, LATIN, LATIN_EXT, NEWSREADER_WEIGHT } from './scripts/font-subsets.mjs';

// SITE_URL: the public address (canonical URLs, sitemap, Open Graph). Set it in .env locally
// and in the Workers Builds settings. Falls back to the workers.dev address; when a custom
// domain is added, change this fallback (or set SITE_URL in Workers Builds).
const { SITE_URL } = loadEnv(process.env.NODE_ENV ?? 'production', process.cwd(), '');
const site = SITE_URL || 'https://portfolio.andrejjovic.workers.dev';

// Fonts: subsets of the Fontsource files, built by `npm run fonts` (scripts/subset-fonts.mjs) into
// src/assets/fonts/. Each family has a latin file and a small file with Ćć Čč Đđ Šš Žž, which the
// browser downloads only when the page uses one of them ("Jović"). Ranges and weights come from
// scripts/font-subsets.mjs, so they always match what the files contain.
const FONTS = './src/assets/fonts';
const latin = LATIN.join(',');
const latinExt = LATIN_EXT.join(',');
const newsreaderWeight = `${NEWSREADER_WEIGHT.min} ${NEWSREADER_WEIGHT.max}`;
const hankenWeight = `${HANKEN_WEIGHT.min} ${HANKEN_WEIGHT.max}`;

export default defineConfig({
  // Static output only.
  output: 'static',
  site,
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
  env: {
    schema: {
      // Both values end up in the page HTML and are public by design.
      PUBLIC_WEB3FORMS_KEY: envField.string({ context: 'client', access: 'public', optional: true }),
      PUBLIC_CF_BEACON_TOKEN: envField.string({ context: 'client', access: 'public', optional: true }),
    },
  },
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Newsreader',
      cssVariable: '--font-serif',
      // Hand-tuned fallback (src/styles/global.css) instead of the generated one, see there.
      optimizedFallbacks: false,
      fallbacks: ['Newsreader Fallback', 'Georgia', 'serif'],
      // Variable font with the optical size (opsz) axis.
      options: {
        variants: [
          { src: [`${FONTS}/newsreader-latin.woff2`], weight: newsreaderWeight, style: 'normal', unicodeRange: [latin] },
          { src: [`${FONTS}/newsreader-latin-ext.woff2`], weight: newsreaderWeight, style: 'normal', unicodeRange: [latinExt] },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Hanken Grotesk',
      cssVariable: '--font-sans',
      fallbacks: ['Arial', 'sans-serif'],
      options: {
        variants: [
          { src: [`${FONTS}/hanken-grotesk-latin.woff2`], weight: hankenWeight, style: 'normal', unicodeRange: [latin] },
          { src: [`${FONTS}/hanken-grotesk-latin-ext.woff2`], weight: hankenWeight, style: 'normal', unicodeRange: [latinExt] },
        ],
      },
    },
  ],
});
