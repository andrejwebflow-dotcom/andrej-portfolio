import { createImageUrlBuilder } from '@sanity/image-url';
import { sanityConfig } from './sanity';
import type { SanityImageData } from './types';

const builder = createImageUrlBuilder({ projectId: sanityConfig.projectId, dataset: sanityConfig.dataset });

/** Size of the image after the editor's crop. */
function croppedSize(image: SanityImageData) {
  const { width, height } = image.asset;
  const crop = image.crop ?? { top: 0, bottom: 0, left: 0, right: 0 };
  return {
    width: Math.round(width * (1 - crop.left - crop.right)),
    height: Math.round(height * (1 - crop.top - crop.bottom)),
  };
}

/**
 * CSS object-position from the hotspot: 0% when the hotspot touches the left
 * (or top) edge, 100% at the right (or bottom), 50% when centred. Keeps the
 * hotspot in view when `object-fit: cover` crops the image.
 */
function objectPosition(image: SanityImageData) {
  const { hotspot } = image;
  if (!hotspot) return '50% 50%';
  const crop = image.crop ?? { top: 0, bottom: 0, left: 0, right: 0 };
  const axis = (center: number, size: number, start: number, end: number) => {
    const span = 1 - start - end;
    const c = (center - start) / span;
    const s = size / span;
    if (s >= 1) return 50;
    return Math.round(Math.min(1, Math.max(0, (c - s / 2) / (1 - s))) * 1000) / 10;
  };
  const x = axis(hotspot.x, hotspot.width, crop.left, crop.right);
  const y = axis(hotspot.y, hotspot.height, crop.top, crop.bottom);
  return `${x}% ${y}%`;
}

/**
 * Responsive image attributes for a Sanity image. `auto=format` lets the CDN
 * serve AVIF or WebP depending on the browser. Widths larger than the image
 * itself are dropped, since the CDN does not upscale.
 */
export function sanityImageAttrs(image: SanityImageData, widths: number[]) {
  const size = croppedSize(image);
  const usable = widths.filter((w) => w < size.width);
  const candidates = [...usable, Math.min(size.width, Math.max(...widths))];
  const unique = [...new Set(candidates)].sort((a, b) => a - b);
  const url = (w: number) => builder.image(image).width(w).fit('max').auto('format').url();
  const largest = unique[unique.length - 1]!;

  return {
    src: url(largest),
    srcset: unique.map((w) => `${url(w)} ${w}w`).join(', '),
    width: largest,
    height: Math.round((largest * size.height) / size.width),
    objectPosition: objectPosition(image),
  };
}

/** Share image: cropped to 1200 × 630 around the hotspot, as JPEG (what every social network reads). */
export function ogImageUrl(image: SanityImageData) {
  return builder.image(image).width(1200).height(630).fit('crop').format('jpg').quality(85).url();
}
