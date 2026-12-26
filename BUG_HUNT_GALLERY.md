# Bug Hunt Report — Public Gallery & Latest Build

> **Historical report — superseded, kept for the record.** This audit was run on 10 Dec 2026 against commit `406ab68`, when the site still had the old layout and a 4-plate placeholder gallery. The site has since been rebuilt on May UI, the gallery now carries 136 real photographs as AVIF-only files with a universal lightbox, and the build is 484 files / 14.36 MB. See `README.md` and `DESIGN.md` for the current state; everything below describes that earlier build only.

**Date:** Thu Dec 10 2026
**Branch:** `testing`
**Commit under test:** `406ab68` (`chore(profile): update location to Ayodhya, Uttar Pradesh`)

## Repository sync status

- `origin/testing` = `406ab68` — same as local `testing`; nothing newer to pull.
- `origin/main` = `4789422` — older than `testing` by 5 commits; pulling `main` would downgrade the site.
- No uncommitted production code remains. Only this report was added.

## Verification environment

- Static export served with `python3 -m http.server 3100 --directory out`
- Pages tested with explicit `.html` paths (`/gallery.html`, `/about.html`, …)
- In-app browser tool used for DOM checks and Lighthouse

> Note: Python's simple HTTP server does not resolve clean URLs such as
> `/gallery`. Testing those paths returns the 404 page, which caused an earlier
> false alarm. Cloudflare Workers handles clean URLs through
> `html_handling: "auto-trailing-slash"`.

## Results

### Gallery interactions — all pass

| Test | Result |
|---|---|
| Gallery renders 4 plates | Pass |
| Filter "Architecture" → 1 plate | Pass |
| Filter reset "All" → 4 plates | Pass |
| `aria-pressed` updates | Pass |
| Tile click opens lightbox | Pass |
| Lightbox title and `01 / 04` counter | Pass |
| Focus moves inside dialog | Pass |
| ArrowRight / ArrowLeft navigate plates | Pass |
| Escape closes and restores body scroll | Pass |
| Browser Back closes lightbox | Pass |
| Canonical `/gallery` | Pass |
| OG image present | Pass |
| `ImageGallery` JSON-LD present | Pass |
| Images load (`naturalWidth > 0`) | Pass |

### Lighthouse — 100 / 100 / 100

| Page | Accessibility | Best Practices | SEO |
|---|---:|---:|---:|
| `/` | 100 | 100 | 100 |
| `/about` | 100 | 100 | 100 |
| `/work` | 100 | 100 | 100 |
| `/connect` | 100 | 100 | 100 |
| `/gallery` | 100 | 100 | 100 |

### Build

- `tsc --noEmit` — pass
- `next build --webpack` — pass, 12 routes prerendered
- Static output — `out/` ~4.0 MB (4 gallery photos only; no bulk import)

## Findings and disposition

1. **Bulk photo import — reverted.** The 140 supplied photos were copied and
   indexed during an earlier attempt, then removed at the owner's request to
   keep the repository and site light. No imported images or `gallery-data.ts`
   remain. External image hosting is the agreed direction.

2. **Gallery filter/search attempt — not shipped.** A search input was added
   during this bug hunt. It appeared in the static HTML but was removed during
   client hydration, so the feature was dropped rather than shipping a broken
   control. Category-based filtering was also tested but reverted to the
   committed tag-based filters, which work correctly for the current plates.

3. **`gallerySrcSet` assumes a `-1280.webp` suffix.** This is fine for the four
   locally optimized plates. When external image URLs are added, the helper
   will construct invalid `srcSet` URLs. It must return `undefined` for
   non-matching sources before external images are wired in.

4. **Gallery has 4 photos.** This is intentional after the import revert. The
   gallery is ready for external URLs or a curated subset later.

5. **No site code changed by this hunt.** Only this report was added; temporary
   debug scripts were deleted.

## Next step

When external image URLs are available, point gallery entries at those URLs and
guard `gallerySrcSet` so it only emits local `srcSet` values for the optimized
plates. No local image files are needed.
