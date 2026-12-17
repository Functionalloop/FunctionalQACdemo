import { IMAGE_WIDTHS } from '../data/images.gen';

/**
 * `src` plus a WebP `srcSet` (from scripts/make-images.py), so a phone downloads a phone-sized photo.
 * Spread it on an <img> and give `sizes` for how wide the photo is drawn.
 */
export function responsive(src: string): { src: string; srcSet?: string } {
  const widths = IMAGE_WIDTHS[src];
  if (!widths) return { src };
  const base = src.replace(/\.jpg$/, '');
  return { src, srcSet: widths.map((w) => `${base}-${w}.webp ${w}w`).join(', ') };
}
