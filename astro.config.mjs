// @ts-check
import { defineConfig, envField, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { loadEnv } from 'vite';

// SITE_URL: the public address (canonical URLs, sitemap, Open Graph). Set it in .env locally
// and in the Workers Builds settings. Falls back to the workers.dev address.
const { SITE_URL } = loadEnv(process.env.NODE_ENV ?? 'production', process.cwd(), '');
const site = SITE_URL || 'https://andrej-portfolio.workers.dev';

// Unicode ranges copied from Fontsource so the browser only downloads the
// latin-ext file when a character like "ć" in "Jović" needs it.
const LATIN =
  'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD';
const LATIN_EXT =
  'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF';

const NEWSREADER = '@fontsource-variable/newsreader/files/newsreader';
const HANKEN = '@fontsource-variable/hanken-grotesk/files/hanken-grotesk';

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
      fallbacks: ['Georgia', 'serif'],
      // Self-hosted Fontsource file with the optical size (opsz) axis.
      options: {
        variants: [
          { src: [`${NEWSREADER}-latin-opsz-normal.woff2`], weight: '200 800', style: 'normal', unicodeRange: [LATIN] },
          { src: [`${NEWSREADER}-latin-ext-opsz-normal.woff2`], weight: '200 800', style: 'normal', unicodeRange: [LATIN_EXT] },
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
          { src: [`${HANKEN}-latin-wght-normal.woff2`], weight: '100 900', style: 'normal', unicodeRange: [LATIN] },
          { src: [`${HANKEN}-latin-ext-wght-normal.woff2`], weight: '100 900', style: 'normal', unicodeRange: [LATIN_EXT] },
        ],
      },
    },
  ],
});
