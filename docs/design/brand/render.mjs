// Renders the OG image and favicons from the HTML files next to this script with
// headless Edge or Chrome, using the site's own fonts. Run from the repo root:
//   node docs/design/brand/render.mjs
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import sharp from 'sharp';

const here = resolve('docs/design/brand');
const out = resolve('public');
const browser = [
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].find(existsSync);
if (!browser) throw new Error('No Edge or Chrome found.');

const tmp = mkdtempSync(join(tmpdir(), 'brand-'));

function shot(file, query, width, height, target) {
  const url = pathToFileURL(join(here, file)).href + query;
  execFileSync(browser, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
    '--default-background-color=00000000', '--virtual-time-budget=3000',
    `--window-size=${width},${height}`, `--screenshot=${target}`, url,
  ], { stdio: 'ignore' });
  return target;
}

// OG image
const og = shot('og-image.html', '', 1200, 630, join(tmp, 'og.png'));
await sharp(og).extract({ left: 0, top: 0, width: 1200, height: 630 }).png({ compressionLevel: 9 }).toFile(join(out, 'og-image.png'));

// Favicons: render big once, scale down.
const big = shot('favicon.html', '?s=512', 512, 512, join(tmp, 'fav.png'));
const crop = sharp(big).extract({ left: 0, top: 0, width: 512, height: 512 });
const bigFull = shot('favicon.html', '?s=512&full', 512, 512, join(tmp, 'fav-full.png'));
await sharp(bigFull).extract({ left: 0, top: 0, width: 512, height: 512 }).resize(180, 180).png().toFile(join(out, 'apple-touch-icon.png'));
await crop.clone().resize(512, 512).png().toFile(join(out, 'icon-512.png'));
await crop.clone().resize(192, 192).png().toFile(join(out, 'icon-192.png'));

// favicon.ico with 32 and 48 px PNG images inside.
const sizes = [32, 48];
const pngs = await Promise.all(sizes.map((s) => crop.clone().resize(s, s).png().toBuffer()));
const header = Buffer.alloc(6 + 16 * sizes.length);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
sizes.forEach((s, i) => {
  const e = 6 + 16 * i;
  header.writeUInt8(s, e);
  header.writeUInt8(s, e + 1);
  header.writeUInt16LE(1, e + 4);
  header.writeUInt16LE(32, e + 6);
  header.writeUInt32LE(pngs[i].length, e + 8);
  header.writeUInt32LE(offset, e + 12);
  offset += pngs[i].length;
});
writeFileSync(join(out, 'favicon.ico'), Buffer.concat([header, ...pngs]));

// favicon.svg: the 512 px render embedded, so the SVG shows the real Newsreader "A".
const svgPng = (await crop.clone().resize(128, 128).png().toBuffer()).toString('base64');
writeFileSync(
  join(out, 'favicon.svg'),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><image width="128" height="128" href="data:image/png;base64,${svgPng}"/></svg>\n`,
);
console.log('Wrote og-image.png, favicon.ico, favicon.svg, apple-touch-icon.png, icon-192.png, icon-512.png to public/');
