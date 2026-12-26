#!/usr/bin/env node
/**
 * Photo pipeline — turns the original JPG library into small, web-ready photos.
 *
 * Output format: AVIF only — the smallest universally supported modern photo
 * format (Chrome/Edge 85+, Firefox 93+, Safari 16.1+, iOS/Android 16.1+).
 * Browsers too old to decode AVIF simply don't get photos, which keeps the
 * build lean and leaves more headroom for more photographs.
 *
 * Sizes:
 *   AVIF   480w  (phones / grid cards)
 *          800w  (retina cards, tablets)
 *          up to 1280w (largest variant for the lightbox; originals above
 *          1280w are downscaled, originals below 900w only get what exists)
 *
 * Usage:
 *   node scripts/build-photos.mjs [source-dir]     (default: ../cdn_images_by_category)
 *
 * It writes:
 *   public/photography/<category>/<slug>-<width>.avif
 *   config/gallery.generated.ts  (typed manifest read by config/gallery.ts)
 *   public/og.jpg                (social share card — kept JPEG for every platform)
 *
 * The source folder is never modified and is not committed.
 */
import { mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import sharp from "sharp";

const ROOT = resolve(import.meta.dirname, "..");
const SOURCE = resolve(process.argv[2] ?? join(ROOT, "..", "cdn_images_by_category"));
const OUT_DIR = join(ROOT, "public", "photography");
const GENERATED_FILE = join(ROOT, "config", "gallery.generated.ts");

const CATEGORIES = [
  { id: "astrophotography", folder: "01_astrophotography_night_sky", label: "Astrophotography & Night Sky", chip: "Night Sky" },
  { id: "light-painting", folder: "02_light_painting_long_exposure", label: "Light Painting & Long Exposure", chip: "Light Painting" },
  { id: "architecture", folder: "03_architecture_heritage", label: "Architecture & Heritage", chip: "Architecture" },
  { id: "macro-nature", folder: "04_macro_nature_wildlife", label: "Macro, Nature & Wildlife", chip: "Macro & Nature" },
  { id: "water-reflections", folder: "05_water_reflections_high_speed", label: "Water, Reflections & High Speed", chip: "Water & Reflections" },
  { id: "street-culture", folder: "06_street_documentary_culture", label: "Street, Documentary & Culture", chip: "Street & Culture" },
  { id: "landscapes", folder: "07_landscapes_sunsets_skies", label: "Landscapes, Sunsets & Skies", chip: "Landscapes" },
  { id: "abstract-still-life", folder: "08_creative_abstract_still_life", label: "Creative, Abstract & Still Life", chip: "Abstract & Still Life" },
];

/** Four home-page photos, in display order (first one is the hero plate). */
const FEATURED = [
  "highway-symphony-overpass-long-exposure",
  "celestial-cascades-night-sky-star-trails",
  "mughal-grandeur-illuminated-historic-tomb",
  "alpine-jewel-mountain-lake-surrounded-hills",
];

const AVIF_MAX = 1280;
const CONCURRENCY = 4;

const SMALL_WORDS = new Set([
  "a", "an", "the", "and", "but", "or", "for", "nor", "on", "in", "of", "to",
  "from", "by", "with", "at", "as", "into", "over", "under", "through",
  "above", "against", "behind", "between", "during", "without", "within",
  "along", "across", "after", "before", "onto", "upon",
]);
const ACRONYMS = { dlf: "DLF", cd: "CD" };

function titleFromSlug(slug) {
  const parts = slug.split("-");
  const out = [];
  for (let i = 0; i < parts.length; i += 1) {
    const token = parts[i];
    if (token === "s" && out.length > 0) {
      out[out.length - 1] += "’s";
      continue;
    }
    if (token === "b" && parts[i + 1] === "w") {
      out.push("B&W");
      i += 1;
      continue;
    }
    if (ACRONYMS[token]) {
      out.push(ACRONYMS[token]);
      continue;
    }
    if (/^\d+$/.test(token)) {
      out.push(token);
      continue;
    }
    const middle = i > 0 && i < parts.length - 1;
    if (middle && SMALL_WORDS.has(token)) out.push(token);
    else out.push(token[0].toUpperCase() + token.slice(1));
  }
  return out.join(" ");
}

/** AVIF widths actually generated for an original of width `w`. */
function avifWidthsFor(w) {
  const widths = [Math.min(480, w)];
  if (w >= 920) widths.push(800);
  const max = Math.min(w, AVIF_MAX);
  if (max > widths[widths.length - 1] + 60) widths.push(max);
  return widths;
}

async function encodePhoto(photo) {
  const { source, category, id, widths } = photo;
  const dir = join(OUT_DIR, category);
  mkdirSync(dir, { recursive: true });

  for (const width of widths) {
    const quality = width <= 480 ? 45 : 50;
    await sharp(source)
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .avif({ quality, effort: 4, chromaSubsampling: "4:2:0" })
      .toFile(join(dir, `${id}-${width}.avif`));
  }
}

function sumDir(dir) {
  let bytes = 0;
  let files = 0;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      const inner = sumDir(full);
      bytes += inner.bytes;
      files += inner.files;
    } else {
      bytes += statSync(full).size;
      files += 1;
    }
  }
  return { bytes, files };
}

async function main() {
  const started = Date.now();
  console.log(`Source: ${SOURCE}`);
  console.log(`Output: ${OUT_DIR}`);

  // 1) Discover photos and collect their intrinsic dimensions.
  const photos = [];
  for (const category of CATEGORIES) {
    const dir = join(SOURCE, category.folder);
    const names = readdirSync(dir)
      .filter((name) => /\.(jpe?g|png)$/i.test(name) && !name.startsWith("."))
      .sort((a, b) => a.localeCompare(b, "en"));

    for (const name of names) {
      const source = join(dir, name);
      const id = name.replace(/\.[a-z0-9]+$/i, "");
      const meta = await sharp(source).metadata();
      const widths = avifWidthsFor(meta.width);
      const maxWidth = widths[widths.length - 1];
      photos.push({
        source,
        category: category.id,
        id,
        title: titleFromSlug(id),
        width: maxWidth,
        height: Math.round((meta.height * maxWidth) / meta.width),
        widths,
        featured: FEATURED.includes(id),
        sourceBytes: statSync(source).size,
      });
    }
  }

  const ids = new Set();
  for (const photo of photos) {
    if (ids.has(photo.id)) throw new Error(`Duplicate photo id: ${photo.id}`);
    ids.add(photo.id);
  }
  for (const id of FEATURED) {
    if (!ids.has(id)) throw new Error(`Featured photo not found: ${id}`);
  }

  // 2) Clean output folder, then encode with a small worker pool.
  rmSync(OUT_DIR, { recursive: true, force: true });
  mkdirSync(OUT_DIR, { recursive: true });

  let cursor = 0;
  let done = 0;
  const workers = Array.from({ length: CONCURRENCY }, async () => {
    while (cursor < photos.length) {
      const photo = photos[cursor];
      cursor += 1;
      await encodePhoto(photo);
      done += 1;
      if (done % 20 === 0 || done === photos.length) {
        console.log(`  encoded ${done}/${photos.length}`);
      }
    }
  });
  await Promise.all(workers);

  // 3) Write the typed manifest.
  const manifest = {
    categories: CATEGORIES.map(({ id, label, chip }) => ({ id, label, chip })),
    featured: FEATURED,
    photos: photos.map((p) => ({
      id: p.id,
      category: p.category,
      title: p.title,
      width: p.width,
      height: p.height,
      widths: p.widths,
      featured: p.featured || undefined,
    })),
  };

  const generated = `// AUTO-GENERATED by scripts/build-photos.mjs — do not edit by hand.
// Re-run \`npm run photos:build\` after adding or replacing photos.

export interface GeneratedCategory {
  id: string;
  label: string;
  chip: string;
}

export interface GeneratedPhoto {
  id: string;
  category: string;
  title: string;
  width: number;
  height: number;
  widths: number[];
  featured?: boolean;
}

export const generatedCategories: GeneratedCategory[] = ${JSON.stringify(manifest.categories, null, 2)};

export const featuredPhotoIds: string[] = ${JSON.stringify(manifest.featured)};

export const generatedPhotos: GeneratedPhoto[] = ${JSON.stringify(manifest.photos, null, 2)};
`;
  writeFileSync(GENERATED_FILE, generated);

  // 3b) Refresh the social share card from the hero photo (JPEG for max compatibility).
  const heroSource = photos.find((p) => p.id === FEATURED[0]).source;
  await sharp(heroSource)
    .rotate()
    .resize({ width: 1200, height: 630, fit: "cover", position: "centre" })
    .jpeg({ quality: 80, mozjpeg: true, progressive: true })
    .toFile(join(ROOT, "public", "og.jpg"));

  // 4) Summary.
  const sourceBytes = photos.reduce((total, p) => total + p.sourceBytes, 0);
  const out = sumDir(OUT_DIR);
  let avifBytes = 0;
  let avifFiles = 0;
  for (const category of CATEGORIES) {
    const dir = join(OUT_DIR, category.id);
    const names = readdirSync(dir);
    for (const name of names) {
      avifBytes += statSync(join(dir, name)).size;
      avifFiles += 1;
    }
    console.log(`  ${category.id.padEnd(20)} ${String(names.length).padStart(3)} files`);
  }
  const mb = (bytes) => `${(bytes / 1048576).toFixed(2)} MB`;
  console.log("");
  console.log(`Photos:      ${photos.length} originals, ${mb(sourceBytes)}`);
  console.log(`AVIF:        ${avifFiles} files, ${mb(avifBytes)}  (the only image format published)`);
  console.log(`Published:   ${out.files} files, ${mb(out.bytes)}  (${((out.bytes / sourceBytes) * 100).toFixed(0)}% of the originals)`);
  console.log(`Manifest:    ${GENERATED_FILE}`);
  console.log(`Social card: public/og.jpg (JPEG, for platforms that do not accept AVIF previews)`);
  console.log(`Finished in ${((Date.now() - started) / 1000).toFixed(1)}s`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
