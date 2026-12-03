/**
 * Font subsets, shared by scripts/subset-fonts.mjs (which builds the files) and astro.config.mjs
 * (which serves them with matching unicode ranges and weights).
 */

/** English text: Basic Latin, Latin-1 (©, é, ü...), Œœ, punctuation (– ‘ ’ “ ” • …), €, ™, minus. The fonts have no arrow glyphs (↗ ← →). */
export const LATIN = ['U+0020-007E', 'U+00A0-00FF', 'U+0152-0153', 'U+2010-2027', 'U+2030-203A', 'U+20AC', 'U+2122', 'U+2190-2193', 'U+2212'];

/** Bosnian, Croatian and Serbian letters: Ćć Čč Đđ Šš Žž ("Jović"). Loaded only when the page uses one. */
export const LATIN_EXT = ['U+0106-0107', 'U+010C-010D', 'U+0110-0111', 'U+0160-0161', 'U+017D-017E'];

const NEWSREADER = '@fontsource-variable/newsreader/files/newsreader';
const HANKEN = '@fontsource-variable/hanken-grotesk/files/hanken-grotesk';

/** Weights the design uses: Newsreader 400 and 500, Hanken Grotesk 400 to 600. */
export const NEWSREADER_WEIGHT = { min: 400, max: 500 };
export const HANKEN_WEIGHT = { min: 400, max: 600 };

export const FONT_SUBSETS = [
  { family: 'Newsreader', file: 'newsreader-latin.woff2', source: `${NEWSREADER}-latin-opsz-normal.woff2`, axes: { wght: NEWSREADER_WEIGHT }, unicodeRange: LATIN },
  { family: 'Newsreader', file: 'newsreader-latin-ext.woff2', source: `${NEWSREADER}-latin-ext-opsz-normal.woff2`, axes: { wght: NEWSREADER_WEIGHT }, unicodeRange: LATIN_EXT },
  { family: 'Hanken Grotesk', file: 'hanken-grotesk-latin.woff2', source: `${HANKEN}-latin-wght-normal.woff2`, axes: { wght: HANKEN_WEIGHT }, unicodeRange: LATIN },
  { family: 'Hanken Grotesk', file: 'hanken-grotesk-latin-ext.woff2', source: `${HANKEN}-latin-ext-wght-normal.woff2`, axes: { wght: HANKEN_WEIGHT }, unicodeRange: LATIN_EXT },
];
