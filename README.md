# Mani Ratan Pratap Singh (MRPS)

<div align="center">

```
  __  __ _____  _____   _____ 
 |  \/  |  __ \|  __ \ / ____|
 | \  / | |__) | |__) | (___  
 | |\/| |  _  /|  ___/ \___ \ 
 | |  | | | \ \| |     ____) |
 |_|  |_|_|  \_\_|    |_____/ 
```

**Personal Website, Project Index & Photographic Monograph**

*"I just build what I find interesting and have fun along the way"*

[![Live Site](https://img.shields.io/badge/Live-maniratansingh.com-1d1d1f?style=flat-square&logo=cloudflare)](https://maniratansingh.com)
[![Next.js 16](https://img.shields.io/badge/Next.js-16.4-black?style=flat-square&logo=next.js)](https://nextjs.org)
[![React 19](https://img.shields.io/badge/React-19.3-087EA4?style=flat-square&logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-7.0-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org)
[![UI](https://img.shields.io/badge/UI-May_UI_·_Liquid_Glass-555?style=flat-square)](DESIGN.md)
[![Photos](https://img.shields.io/badge/Photos-136_AVIF_only-555?style=flat-square)](#photographic-monograph--gallery)
[![Cloudflare Workers](https://img.shields.io/badge/Deploy-Cloudflare_Workers_Static_Assets-F38020?style=flat-square&logo=cloudflare)](wrangler.jsonc)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)

[🌐 Live Site](https://maniratansingh.com) • [📷 Photo Archive](https://maniratansingh.com/gallery) • [🔬 Technical Lab (mrps.in)](https://mrps.in) • [📝 Dispatches](https://mrps.in/blog/) • [🔐 Vault](https://maniratansingh.com/vault)

</div>

> **Branch note — read this first.** This documentation describes the **`testing`** branch: the active line of development and the code deployed live at [maniratansingh.com](https://maniratansingh.com). `main` is the older production line and is many commits behind (it is still the GitHub default branch). When working on this site, work from `testing` — see the deployment section below.

---

## Overview

This repository powers [maniratansingh.com](https://maniratansingh.com) — the quiet, mobile-first personal website, project index and photographic monograph of **Mani Ratan Pratap Singh (MRPS)**, based in Ayodhya, Uttar Pradesh, India.

It is built with the **May UI** design system (`@adit_firdaus/may-ui`) plus a restrained, strictly neutral **Liquid Glass** layer: large readable type, 48 px+ touch targets, light (`#f5f5f7`) and dark (`#000000`) themes, no coloured glows or gradients, and a little robot companion living inside the header capsule. Everything is prerendered to static files and served from Cloudflare's edge.

### What's on the site

1. **Quiet personal home (`/`)** — a Live Lock Screen–style hero: the featured photograph breathes slowly, a real-time Ayodhya (IST) clock and date/daypart chip sit in glass over the image, and desktop pointers get a gentle tilt. Below it: four featured projects, three photo previews, and the direct contact card. Content stays plain and factual — no invented captions, dates or EXIF.
2. **Project index (`/work`)** — all **18** public projects synced from [`github.com/maniratansingh`](https://github.com/maniratansingh) on 27 December 2026, grouped by category. Each opens an adaptive May UI `Sheet` (bottom sheet on phones, dialog on desktop) deep-linkable via `/work?project=<id>`; four are featured on the home page. `config/projects.ts` is the source of truth.
3. **Photographic monograph (`/gallery`)** — **136 original photographs** in eight collections, filtered by nine chips (`All` + eight collections). Every card is a lazy-loaded, responsive **AVIF-only** `<img>`; cards are never hidden behind scroll animations. Once any photo is open, the **universal lightbox** walks all 136 photos in collection order — Previous/Next, keyboard arrows or swipe — crossing collections and looping from 136 back to 1, with deep links via `/gallery?photo=<id>`. No second image format is stored.
4. **Mobile-first shell & craft** — a floating glass header capsule (avatar, inline navigation on desktop, robot companion, icon-only moon/sun toggle); a four-item **64 px bottom tab bar** on phones (hand-drawn SVG icons, folds to icons while scrolling); a circular View Transition theme reveal with browser `theme-color`/`color-scheme` kept in sync; a reading-progress hairline; a keyboard-only `⌘K` command palette (pages, projects, photos, theme, email); installable PWA metadata.
5. **Header robot companion** — a small expressive face inside the header capsule with eyebrows, blinks, gaze tracking, context-aware phrases for sections, routes, photos (“5/136”), projects, copied email/link and saved contact. It speaks full phrases on wider screens, a short type-on word plus face on compact phones, and respects `prefers-reduced-motion`. Full behaviour is documented in [`DESIGN.md`](DESIGN.md).
6. **Contact, vault & machine-readable output** — `/connect` offers email, copy-email, a downloadable vCard (`Mani-Ratan-Singh.vcf`) and social links; `/vault` opens directly with a calm placeholder until private links and access control are enabled; `/llms.txt`, `/llms-full.txt`, Schema.org JSON-LD, `robots.txt`, `sitemap.xml` and the generated 1200×630 `og.jpg` cover search engines, social cards and AI agents.

## Stack at a glance

| Layer | Choice |
|---|---|
| Framework | Next.js **16.4** App Router, static export (`output: "export"`), webpack builds (`next dev --webpack`, `next build --webpack`) |
| UI | React **19.3**, TypeScript **7.0** (strict), May UI `@adit_firdaus/may-ui` linked from the sibling `../may-ui`, custom styles in `app/globals.css` |
| Icons & fonts | `react-icons/io5` plus a hand-drawn SVG set for the tab bar; May UI's SF Pro system stack |
| Photography | `sharp` **0.35** → AVIF only (`480w`, `800w`, up to `1280w`), built by `scripts/build-photos.mjs` |
| Hosting | Cloudflare **Workers Static Assets** (`wrangler.jsonc` → `./out`), deployed with `npx wrangler deploy` |
| Machine-readable | `public/llms.txt`, `public/llms-full.txt`, Schema.org JSON-LD, sitemap, robots, Open Graph + Twitter card |
| Node | **22** (`.nvmrc`, `.node-version`) |

## Project structure

```
.
├── app/                                # Next.js 16 App Router (static export)
│   ├── layout.tsx                      # Metadata, JSON-LD, theme boot script, viewport theme-color
│   ├── template.tsx                    # Soft page fade on route change
│   ├── page.tsx                        # Home: Hero · WorkPreview · PhotographyPreview · ConnectSection
│   ├── globals.css                     # Tokens, shell, gallery, lightbox, robot, themes
│   ├── about/page.tsx
│   ├── connect/page.tsx
│   ├── gallery/page.tsx                # Metadata + ImageGallery JSON-LD
│   ├── vault/page.tsx
│   ├── work/page.tsx
│   ├── not-found.tsx
│   ├── manifest.ts                     # PWA manifest
│   ├── robots.ts · sitemap.ts
│   └── icon.svg · apple-icon.png
├── components/
│   ├── about/AboutPage.tsx
│   ├── gallery/
│   │   ├── GallerySection.tsx          # Filter chips, titled collection grids, lightbox state, deep links
│   │   ├── PhotoLightbox.tsx           # Adaptive Sheet: prev/next, keys, swipe, zoom, share, robot counter
│   │   └── PhotoPicture.tsx            # Single responsive AVIF <img> renderer
│   ├── home/
│   │   ├── LiveLock.tsx                # Live Ayodhya IST clock + date/daypart chip
│   │   ├── ScrollHint.tsx
│   │   ├── WorkPreview.tsx             # Four featured projects
│   │   └── PhotographyPreview.tsx      # Three featured photos
│   ├── motion/
│   │   ├── LiquidFrame.tsx
│   │   └── Reveal.tsx                  # Scroll reveal with scroll/resize fallback (never stalls)
│   ├── providers/
│   │   ├── AppProviders.tsx            # Theme state, browser chrome sync, view transitions
│   │   └── SiteRoot.tsx
│   ├── sections/                       # Hero.tsx · WorkShowcase.tsx · ConnectSection.tsx
│   ├── shell/
│   │   ├── AppShell.tsx
│   │   ├── SiteHeader.tsx              # Floating glass capsule: brand, nav, robot, theme toggle
│   │   ├── BotBuddy.tsx                # Header robot companion (expressions, speech modes)
│   │   ├── MobileTabBar.tsx            # Four-item 64 px floating tab bar (hand-drawn SVG icons)
│   │   ├── SiteSearch.tsx              # ⌘K / Ctrl-K command palette
│   │   ├── ThemeToggle.tsx             # Icon-only moon/sun pill
│   │   └── SiteFooter.tsx
│   ├── vault/VaultPortal.tsx
│   └── work/ProjectModal.tsx
├── config/
│   ├── site.ts                         # Identity, links, navigation
│   ├── content.ts                      # Biographical & home copy
│   ├── projects.ts                     # 18 projects synced from GitHub
│   ├── gallery.ts                      # Types, categories, photosByCategory, AVIF srcset helpers
│   ├── gallery.generated.ts            # Auto-generated manifest — run `npm run photos:build`
│   └── vault.ts                        # Encrypted vault payload (AES-256-GCM)
├── lib/                                # clipboard.ts · contact-card.ts · haptics.ts
├── scripts/
│   ├── build-photos.mjs                # Originals → AVIF library + manifest + og.jpg
│   └── vault-crypto.mjs                # Encrypt/decrypt the vault link list
├── public/
│   ├── _headers                        # Cloudflare cache + security headers
│   ├── photography/                    # 390 AVIF files in 8 collection folders (11.36 MB)
│   ├── author-128.webp · author-256.webp · author-640.webp
│   ├── og.jpg                          # 1200×630 JPEG social card (generated from the hero photo)
│   └── llms.txt · llms-full.txt
├── .github/workflows/deploy.yml        # Legacy main-only workflow (see deployment)
├── DESIGN.md                           # Design system, robot, gallery & motion spec
├── PRODUCT.md                          # Product truth & brand commitments
├── BUG_HUNT_GALLERY.md                 # Historical gallery audit (superseded, kept for the record)
├── next.config.ts                      # output: "export", React strict mode
├── wrangler.jsonc                      # Cloudflare Workers Static Assets → ./out
├── package.json · tsconfig.json
└── LICENSE
```

## Getting started

### Prerequisites

- **Node.js 22** (see `.nvmrc` / `.node-version`) and npm 10+.
- **May UI as a sibling checkout.** `package.json` depends on `@adit_firdaus/may-ui` via `file:../may-ui` (and `package-lock.json` resolves it there). Place the current May UI repository at `../may-ui`, next to this repository — install and build will fail without it. The npm registry build of May UI is older and is not what this site uses.

### Run locally

```bash
# from the parent folder that contains both `may-ui/` and `mani-ratan-singh/`
git clone https://github.com/maniratansingh/mani-ratan-singh.git
cd mani-ratan-singh
git checkout testing

npm ci
npm run dev        # http://localhost:3000
```

Other scripts:

```bash
npm run typecheck  # tsc --noEmit
npm run build      # static export → ./out
npm start          # serve ./out on http://localhost:3000
npm run photos:build -- ../cdn_images_by_category   # rebuild the photo library
npm run deploy     # npx wrangler deploy
```

## Building, previewing & deploying

### Static export

```bash
npm run build       # next build --webpack, output: "export"
npx serve out -l 3000
```

`out/` is a completely static site: 8 HTML pages, RSC payloads, versioned JS/CSS bundles, 390 AVIF photos and static assets. On this build it is **484 files / 14.36 MB** (see [Build footprint](#build-footprint)).

### Branches, CI & deployment

| Branch | Role |
|---|---|
| `testing` | **Active line of development.** The May UI rebuild, 136-photo AVIF library, universal lightbox and robot work live here, and every recent live release has been built and deployed from this branch. Update docs against this branch. |
| `main` | **Older production line** and GitHub's default branch. It is well over ten commits behind `testing` and still carries the pre–May UI site with the small placeholder gallery. Do not treat it as current. |

Releasing live from `testing`:

```bash
npm run typecheck
npm run build
npx serve out -l 3000          # optional local smoke test
git add -A && git commit -m "…"
git push origin testing
npx wrangler deploy            # uploads ./out to Worker "mani-ratan-singh"
```

- **Live site:** [https://maniratansingh.com](https://maniratansingh.com) (Worker `mani-ratan-singh`; default workers.dev URL: [mani-ratan-singh.maniratanpratapsingh.workers.dev](https://mani-ratan-singh.maniratanpratapsingh.workers.dev)). Run `npx wrangler login` once to authorise OAuth.
- **`.github/workflows/deploy.yml`** is the old CI workflow. It triggers only on pushes and pull requests to **`main`**, needs `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` secrets, and would also need a sibling `../may-ui` checkout to install. It is not part of recent releases — the live site is deployed locally with `wrangler deploy`. Pushing `testing` does not trigger a deploy.

`wrangler.jsonc`:

```jsonc
{
  "$schema": "node_modules/wrangler/config-schema.json",
  "name": "mani-ratan-singh",
  "compatibility_date": "2026-11-02",
  "assets": {
    "directory": "./out",
    "not_found_handling": "404-page",
    "html_handling": "auto-trailing-slash"
  }
}
```

## Photographic monograph & gallery

### Collections

The 136 photographs are grouped into eight collections (`config/gallery.ts` / `config/gallery.generated.ts`). Each collection maps to one source folder and one filter chip:

| Chip | Collection label | Collection id · source folder | Photos |
|---|---|---|---:|
| Night Sky | Astrophotography & Night Sky | `astrophotography` · `01_astrophotography_night_sky` | 4 |
| Light Painting | Light Painting & Long Exposure | `light-painting` · `02_light_painting_long_exposure` | 12 |
| Architecture | Architecture & Heritage | `architecture` · `03_architecture_heritage` | 17 |
| Macro & Nature | Macro, Nature & Wildlife | `macro-nature` · `04_macro_nature_wildlife` | 25 |
| Water & Reflections | Water, Reflections & High Speed | `water-reflections` · `05_water_reflections_high_speed` | 13 |
| Street & Culture | Street, Documentary & Culture | `street-culture` · `06_street_documentary_culture` | 17 |
| Landscapes | Landscapes, Sunsets & Skies | `landscapes` · `07_landscapes_sunsets_skies` | 31 |
| Abstract & Still Life | Creative, Abstract & Still Life | `abstract-still-life` · `08_creative_abstract_still_life` | 17 |
| **All** | **All photographs** | all of the above | **136** |

Titles are derived from the original filenames; nothing is invented (no fabricated locations, years or EXIF). Originals are sRGB and carry no EXIF/ICC/orientation metadata.

**Featured four** (hero + three home previews, in order):

1. `highway-symphony-overpass-long-exposure` — hero + `og.jpg` source (Light Painting)
2. `celestial-cascades-night-sky-star-trails` (Night Sky)
3. `mughal-grandeur-illuminated-historic-tomb` (Architecture)
4. `alpine-jewel-mountain-lake-surrounded-hills` (Landscapes)

### Photo pipeline

Originals live **outside the repository** in `../cdn_images_by_category` (never commit them). One script rebuilds the whole library:

```bash
npm run photos:build -- ../cdn_images_by_category
# or: node scripts/build-photos.mjs [source-dir]
```

`scripts/build-photos.mjs` (Node + `sharp`) reads each category folder listed in `CATEGORIES`, strips metadata, encodes AVIF only and writes:

- `public/photography/<collection>/<slug>-<width>.avif` — **AVIF is the only photo format** (Chrome/Edge 85+, Firefox 93+, Safari 16.1+, iOS/Android 16.1+). Widths: `480w` (phones / grid cards), `800w` (retina cards, tablets), and the largest variant up to `1280w` for the lightbox. Quality 45 at 480w, 50 at 800w+ (effort 4, 4:2:0). Originals smaller than those widths only get the widths they actually have. There is **no JPEG fallback**: a second format added 6.3 MB of dead build weight that current browsers never request; browsers too old to decode AVIF simply show alt text.
- `config/gallery.generated.ts` — the typed manifest (categories, 136 photos, `featuredPhotoIds`) that `config/gallery.ts` turns into categories, AVIF `srcset` helpers and the home-page selection.
- `public/og.jpg` — 1200×630 JPEG social card regenerated from the hero photo (JPEG on purpose: link-preview platforms require it).

Every photo renders through `components/gallery/PhotoPicture.tsx` as one responsive `<img srcset="…avif …w" sizes="…">` with explicit `width`/`height` and `decoding="async"` — used by the hero, home previews, grid cards and lightbox. Adding photos to a category folder and re-running the script updates the grids, chip counts, structured data, search, lightbox and home selection automatically.

### Universal lightbox

- **Grid:** nine filter chips (horizontal scroll on phones, wrap on desktop). `All` shows eight titled collection grids with counts; a collection chip narrows the grid to that collection.
- **Viewer:** opening **any** photo, from `All` or from any collection chip, starts the viewer at that photo's place in the 136-photo library. Previous / Next buttons, keyboard `←` / `→` and horizontal swipes then walk photos **1 → 136 in collection order**, crossing from one collection into the next (the sheet's collection label and the “Photo N of 136” counter update as it goes), and wrap from 136 back to 1 and 1 back to 136.
- Filter chips only narrow the grid behind the sheet; closing the viewer returns to the same filtered grid.
- Double-tap / double-click zooms around the tapped point (2.2×, with a 44 px zoom chip), Share copies `/gallery?photo=<id>` and the robot acknowledges, and `/gallery?photo=<id>` opens at that photo's place in the library with the `All` grid behind it. The robot narrates the counter on compact screens as `5/136`.
- Cards are never wrapped in scroll-reveal animations — with 136 photos, a fling or jump could skip past an observer frame and leave cards invisible. Cards are always rendered visible; only the images lazy-load.

### Current photo library numbers

| Asset group | Files | On disk | Average |
|---|---:|---:|---:|
| 480w AVIF (phone cards) | 136 | 1.30 MB | 9.8 KB |
| 800w AVIF (retina cards / tablets) | 118 | 3.20 MB | 27.8 KB |
| Master / native-width AVIF (lightbox) — 51×1280w (3.36 MB), 60×1080w (2.67 MB), 25 small originals (0.82 MB) | 136 | 6.86 MB | 51.7 KB |
| **Photos total** | **390** | **11.36 MB** | **29.8 KB / file · 85.5 KB / photo** |

- 136 originals (26.04 MB) → **390 AVIF files, 11.36 MB** — **56% smaller**, and 79.1% of the whole built site. Largest photo: `himalayan-solitude-snowy-peaks-stream-1280.avif` (156.8 KB); largest single file in the build is `gallery.html` (281 KB).
- First screen load: about **5 lazy photos (~39 KB)** on a phone, or **13 (~142 KB)** on desktop. Browsers only fetch the width they need via `srcset`/`sizes`.
- Small originals have only two variants (480w + native width); full-size originals have three (480w, 800w, master).

## Build footprint

`out/` — the exact folder uploaded by `wrangler deploy` — on the current build (27 Dec 2026):

| Component | Files | Size | Share |
|---|---:|---:|---:|
| Photos — 390 AVIF in `photography/` | 390 | 11.36 MB | 79.1% |
| Next.js bundles — 38 JS files (1.24 MB) + 1 CSS file (42 KB) | 39 | 1.28 MB | 8.9% |
| Pre-rendered HTML — 8 pages (gallery 281 KB, work 145 KB, home 141 KB, connect 119 KB, about 108 KB, vault 105 KB, 404 ×2 102 KB) | 8 | 1.08 MB | 7.5% |
| RSC / route `.txt` payloads | 36 | 0.45 MB | 3.1% |
| Static assets — `og.jpg` 112.8 KB, `apple-icon.png` 38.5 KB, author portraits 20 KB, `_headers`, `icon.svg`, `sitemap.xml`, `manifest.webmanifest` | 9 | 0.17 MB | 1.2% |
| `llms.txt` (10.3 KB) + `llms-full.txt` (21.6 KB) | 2 | 0.03 MB | 0.2% |
| **Total build** | **484** | **14.36 MB** | **100%** |

Row sizes are rounded independently; the exact total is 15,062,606 bytes. That is the deploy size, not the per-visitor download: text assets gzip from ~2.8 MB to ~0.73 MB, and photos lazy-load per screen.

### Cloudflare Workers Static Assets limits

| Limit | Free | Workers Paid | Current | Headroom |
|---|---|---|---|---|
| Files per Worker version | **20,000** | 100,000 (Wrangler ≥ 4.34) | **484 (2.4%)** | ~19,500 files ≈ **6,800 more photos** at ~2.87 files/photo |
| Individual file size | **25 MiB** | 25 MiB | 281 KB largest (1.1% of limit); largest photo 157 KB | — |
| Total size | No total-size cap documented | — | 14.36 MB | — |
| Static asset requests | Free & unlimited | — | — | The Free 100,000/day request limit applies only to Worker code, which this site does not run. |
| `_headers` / `_redirects` | 100 header rules / 2,000 static + 100 dynamic redirects | same | 1 `_headers` file | — |

At the current average of 85.5 KB per photo, 6,800 more photos would add ~580 MB of photos; there is no documented total-size limit, though deploy/upload time grows with size. For a library in the hundreds of megabytes, bulk media can move to Cloudflare R2.

### GitHub — image & repository limits

| Limit | Value |
|---|---|
| File warning (git push) | over **50 MiB** — Git warns; push still succeeds |
| File hard block (git push) | over **100 MiB** — push rejected |
| Browser upload | **25 MiB** per file, up to 100 files at a time |
| Single push size | **2 GB** enforced |
| Repository size | ideally under **1 GB**; under **5 GB** strongly recommended (GitHub's repository-limits page also cites ~10 GB on-disk guidance) |
| Git LFS | **2 GB** per file on Free & Pro (4 GB Team, 5 GB Enterprise Cloud); Free includes 10 GiB LFS storage + 10 GiB/month bandwidth |
| Release assets | under **2 GiB** per file, up to 1,000 assets per release; no total size or bandwidth cap |
| Issue / PR images | 10 MB (not used for site assets) |

Where this repository stands: GitHub reports the repo at roughly **7 MB** (`.git` is ~19 MB locally), the largest tracked file is a **157 KB** AVIF photo, and the whole photo library is **11.36 MB across 390 files** — well inside every limit. The source originals (`../cdn_images_by_category`) stay out of Git. Note that Git history keeps every committed blob forever, so each full re-encode of the library adds roughly another 11 MB to history (still small, but originals should never be committed).

## Updating the vault

`/vault` currently opens directly and shows a calm “The vault is open” placeholder — private links and access control will be enabled later. The encrypted payload and tooling remain in place for that:

- `config/vault.ts` stores the link list encrypted at rest with **AES-256-GCM** (PBKDF2-SHA256 key derivation, 210,000 iterations). Plaintext `scripts/vault-data.json` is git-ignored.
- `scripts/vault-crypto.mjs` encrypts the source list and writes `config/vault.ts`:

```bash
# 1. Write the plaintext link array locally (git-ignored)
#    scripts/vault-data.json
# 2. Encrypt it and regenerate config/vault.ts
node scripts/vault-crypto.mjs encrypt '<passcode>' scripts/vault-data.json
# 3. Delete the plaintext source
rm scripts/vault-data.json
```

Client-side encryption keeps subdomains out of the shipped JavaScript bundle, but it is not a replacement for real authentication — never store secrets in the payload.

## Verification

Standard checks before a release:

```bash
npm run typecheck
npm run build
npx serve out -l 3000
```

What was verified for the current build (390×844 and 1440×900, plus live after deploy):

- **Gallery:** all 136 cards visible under `All` (0 hidden/stuck) at top, after wheel flings and after jumping to the bottom; filter round trips (Landscapes 31 → All 136) keep everything visible.
- **Universal lightbox:** full 136-step walk from photo 1 matched every title, collection label, image file, counter and history state (0 mismatches) and wrapped 136 → 1; Previous from 1 wraps to 136. Opened from a filtered grid — e.g. Night Sky 2nd photo → `Photo 2 of 136` → Next ×3 crosses to Light Painting `Photo 5 of 136`; Architecture 2nd photo → `Photo 18 of 136` → … → `Photo 34` in Macro, Nature & Wildlife. Keyboard arrows, mobile swipe across collections, share links and `/gallery?photo=` deep links verified; closing returns to the filtered grid.
- **Site:** theme sync (browser chrome follows site theme), tab bar, robot clearance and narration (`5/136` compact, `Photo 5 of 136` wide), reduced-motion paths, other routes' reveals (home, work) — no stuck elements; zero console errors or failed requests.
- **Live deployment:** `/gallery` returns 200 with 136 cards and 390 AVIF references; AVIF files return `200 image/avif`; old WebP/JPG placeholders return 404; `og.jpg` returns the regenerated JPEG.
- **Accessibility spot checks** from the rebuild: 48 px+ targets, focus-visible states, reduced-motion respect, semantic headings and alt text.

## Edge headers & security

All deployments serve strict headers from `public/_headers`:

- **Global:** `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`, `Strict-Transport-Security: max-age=31536000; includeSubDomains`.
- **Immutable bundles:** `/_next/static/*` → `Cache-Control: public, max-age=31536000, immutable`.
- **Photography & media:** `/photography/*`, `/author-*.webp`, `/og.jpg`, `/icon.svg`, `/apple-icon.png` → `Cache-Control: public, max-age=2592000, stale-while-revalidate=86400` (30 days + SWR).
- **Machine docs:** `/llms.txt`, `/llms-full.txt` → 1 day + 1 hour SWR with `Content-Type: text/plain; charset=utf-8`; `/robots.txt`, `/sitemap.xml` → 1 day.

## Author & colophon

- **Author:** Mani Ratan Pratap Singh (MRPS)
- **Identity:** Curious builder, systems tinkerer & photographer
- **Location:** Ayodhya, Uttar Pradesh, India
- **Primary Website:** [maniratansingh.com](https://maniratansingh.com)
- **Technical Hub:** [mrps.in](https://mrps.in)
- **Instagram:** [@maniratanpratapsingh](https://www.instagram.com/maniratanpratapsingh/)
- **GitHub:** [@maniratansingh](https://github.com/maniratansingh)
- **Email:** [email@mrps.in](mailto:email@mrps.in)

## License

This project is open-source under the [MIT License](LICENSE). Feel free to explore, learn from, and adapt the engineering and design patterns.
