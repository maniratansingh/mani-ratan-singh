/**
 * =========================================================================
 * PHOTO LIBRARY — 136 real photographs in eight collections
 * =========================================================================
 *
 * The optimized files in `public/photography/<category>/` and the manifest in
 * `config/gallery.generated.ts` are produced from the original JPG library by
 * `npm run photos:build` (see `scripts/build-photos.mjs`):
 *
 *   AVIF  — the one and only photo format (480w · 800w · up to 1280w).
 *           AVIF is the smallest modern photo format and is supported by every
 *           current browser (Chrome/Edge 85+, Firefox 93+, Safari 16.1+,
 *           iOS/Android 16.1+). Keeping a second format around only wasted
 *           build size; browsers too old to decode AVIF show the alt text.
 *
 * Every card, the hero and the lightbox render through `<PhotoPicture>`, a
 * single responsive `<img>` with `srcset`/`sizes` pointing at AVIF files.
 * (`public/og.jpg` stays JPEG — social platforms need it for link previews.)
 */

import {
  featuredPhotoIds,
  generatedCategories,
  generatedPhotos,
} from "./gallery.generated";

export interface GalleryExif {
  lens: string;
  aperture: string;
  shutter: string;
  iso: string;
}

export interface GalleryCategory {
  id: string;
  label: string;
  /** Short label used on filter chips. */
  chip: string;
}

export interface GalleryPhoto {
  id: string;
  category: string;
  categoryLabel: string;
  title: string;
  /** Descriptive alt text for screen readers. */
  alt: string;
  /** Intrinsic size of the largest generated variant (prevents layout shift). */
  width: number;
  height: number;
  /** Available AVIF widths, smallest → largest. */
  widths: number[];
  featured?: boolean;
  exif?: GalleryExif;
}

export const galleryCategories: GalleryCategory[] = generatedCategories;

const categoryLabel = new Map(galleryCategories.map((category) => [category.id, category.label]));

export const galleryPhotos: GalleryPhoto[] = generatedPhotos.map((photo) => {
  const label = categoryLabel.get(photo.category) ?? photo.category;
  return {
    ...photo,
    categoryLabel: label,
    alt: `${photo.title} — ${label}`,
  };
});

export const galleryTotal = galleryPhotos.length;

/** Photos grouped by collection id, in library order. */
export const photosByCategory: Record<string, GalleryPhoto[]> = Object.fromEntries(
  galleryCategories.map((category) => [
    category.id,
    galleryPhotos.filter((photo) => photo.category === category.id),
  ]),
);

/** Home-page selection, in display order — the first one is the hero plate. */
export const featuredPhotos: GalleryPhoto[] = featuredPhotoIds
  .map((id) => galleryPhotos.find((photo) => photo.id === id))
  .filter((photo): photo is GalleryPhoto => Boolean(photo));

/** Public URL for one generated AVIF variant. */
export function photoUrl(photo: GalleryPhoto, width: number) {
  return `/photography/${photo.category}/${photo.id}-${width}.avif`;
}

/** Responsive AVIF srcset (e.g. "…-480.avif 480w, …-800.avif 800w, …"). */
export function photoAvifSrcSet(photo: GalleryPhoto) {
  return photo.widths.map((width) => `${photoUrl(photo, width)} ${width}w`).join(", ");
}

/** Sensible `src` default for browsers that ignore srcset (800w if present). */
export function photoDefaultSrc(photo: GalleryPhoto) {
  const width = photo.widths.includes(800)
    ? 800
    : photo.widths[photo.widths.length - 1];
  return photoUrl(photo, width);
}

/** Largest AVIF variant (lightbox master, structured data). */
export function photoLargestSrc(photo: GalleryPhoto) {
  return photoUrl(photo, photo.widths[photo.widths.length - 1]);
}
