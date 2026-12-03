/**
 * Builds the site's font files from the Fontsource packages: `npm run fonts`.
 *
 * The Fontsource files cover whole scripts and every weight (Newsreader latin + latin-ext with the
 * optical size axis: 219 KB). This keeps only the characters an English site with Bosnian, Croatian
 * and Serbian names needs, and only the weights the design uses, so the page loads about 110 KB of
 * fonts instead of 274 KB. The optical size axis (opsz) stays complete.
 *
 * Output goes to src/assets/fonts/ and is committed. astro.config.mjs points the Fonts API at these
 * files with the same unicode ranges and weights (scripts/font-subsets.mjs), so a character outside
 * them falls back to the metric-matched system font instead of showing a missing glyph.
 *
 * Run it again after updating the Fontsource packages, or to add characters or weights.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import subsetFont from 'subset-font';
import { FONT_SUBSETS } from './font-subsets.mjs';

const require = createRequire(import.meta.url);
const outDir = new URL('../src/assets/fonts/', import.meta.url);

/** Turns a unicode-range list ("U+0020-007E", "U+00A9") into the characters it covers. */
function charsFromRanges(ranges) {
  let chars = '';
  for (const range of ranges) {
    const [start, end = start] = range.replace(/U\+/g, '').split('-').map((hex) => parseInt(hex, 16));
    for (let code = start; code <= end; code++) chars += String.fromCodePoint(code);
  }
  return chars;
}

await mkdir(outDir, { recursive: true });

for (const font of FONT_SUBSETS) {
  const source = await readFile(require.resolve(font.source));
  const output = await subsetFont(source, charsFromRanges(font.unicodeRange), {
    targetFormat: 'woff2',
    variationAxes: font.axes,
  });
  await writeFile(new URL(font.file, outDir), output);
  console.log(`${font.file}: ${(source.length / 1024).toFixed(0)} KB -> ${(output.length / 1024).toFixed(1)} KB`);
}
