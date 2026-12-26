# Design System: May UI × Liquid Glass (clean, neutral, mobile-first)

## Direction
A quiet personal website for family, friends and anyone who opens the link. Built with **May UI** (`@adit_firdaus/may-ui`) for every component, a **Liquid Glass** touch on floating chrome, and a strictly neutral Apple palette. Nothing decorative competes with the content: no coloured glows, no gradients behind text, no grain, no serif flourishes, no tiny uppercase labels.

## First principles
- **Mobile first.** Single column, large readable type (18px body, 48–56px targets), big pill buttons, and a floating four-item Liquid Glass tab bar (Home · Work · Photos · Vault) that folds to icons while scrolling down, expands on scroll up, and scrolls to top when the active tab is tapped. Desktop only adds a simple inline nav in the same glass capsule.
- **Live Lock Screen hero.** The lead photograph behaves like an iPhone Lock Screen: slow breathing zoom, a real-time Ayodhya clock (HH:MM IST), a glass chip with the date and daypart ("Sat 26 Dec · Night in Ayodhya"), and — on desktop pointers — a gentle visionOS-style tilt with a specular glare that follows the mouse. Under reduced motion it is completely still.
- **Easy to understand.** Plain words and few choices: Home has two buttons ("See my work", "Contact me"), a short work list, three photos, and one contact card.
- **Clean both ways.** Light is `#f5f5f7` with white surfaces and black primary pills; dark is pure black with `#1c1c1e` surfaces and white primary pills. No blue or purple cast in either mode.

## Tokens (`.mrps-root`)
| Role | Light | Dark |
|---|---|---|
| Page background | `#f5f5f7` | `#000000` |
| Surface (cards, lists) | `#ffffff` | `#1c1c1e` |
| Nested surface | `#f2f2f5` | `#2c2c2e` |
| Primary ink | `#1d1d1f` | `#f5f5f7` |
| Secondary ink | `#6e6e73` | `#a1a1a6` |
| Tertiary ink | `#86868b` | `#8e8e93` |
| Separator | `rgba(0,0,0,.08)` | `rgba(255,255,255,.10)` |
| Primary fill / on-primary | `#1d1d1f` / `#fff` | `#f5f5f7` / `#111113` |
| Glass (header, tab bar, overlays) | `rgba(255,255,255,.86)` + blur | `rgba(28,28,30,.86)` + blur |

Radii: `20px` cards, `26px` sheets. Goodbye gradients.

## Typography
- One family: the May UI SF Pro stack.
- Display `clamp(2.4rem, 5vw, 3.9rem)`, weight 600, tracking `-0.04em`.
- Page titles `clamp(2.1rem, 4vw, 3.2rem)`; section titles `clamp(1.65rem, 2.8vw, 2.25rem)`.
- Body copy is May `body` at `line-height: 1.66`, secondary ink, max `60ch`.

## Surfaces & glass
- Content cards and lists are flat surfaces with a soft two-layer shadow and hairline separators — calm, fast, no backdrop filter.
- Glass is reserved for things that float: the header capsule, the mobile tab bar, modals, the command palette, popovers and toasts.
- **Floating tab bar polish:** centred by overriding May's `width: 100%` + `inset-inline` clash (which pushed the capsule 16 px right); capsule is `min(100%, 22rem)` wide with four equal-width slots, **64 px tall**, 30 px glyphs, 13 px labels (500 weight, 600 when active) and a constant width between expanded and folded states. All four icons are a hand-drawn SVG set on one 24 px grid, one 1.8 stroke weight, round caps and the same ~17–18-unit optical box — the **same geometry in both states** (no bulky filled active icon), with the active tab carried by the sliding pill, full-strength ink and heavier label while inactive tabs use tertiary ink. When labels fold away on scroll they leave the flex flow, so the glyph sits in the true optical centre of its slot instead of riding 10 px high.
- **Theme toggle is icon-only:** one round 44 px grey pill in the header — a moon in light mode (tap to go dark) and a sun in dark mode (tap to go light). No words, which frees about 57 px of header width, lets the full name stay on one line down to 320 px, and keeps the action named for screen readers via `aria-label="Switch to dark/light mode"` + `title`. That freed room is passed straight to the robot: a slightly larger capsule + face, and on phones it now keeps its face visible while speaking (see Robot buddy).
- Icons are monochrome in soft gray tiles; status colours are avoided. No coloured badges or gradients.

## Browser chrome follows the site theme
- The site has one theme, chosen by the visitor (or the OS on a first visit) — never a mismatch between the page and the browser around it.
- **Boot script before first paint** (`app/layout.tsx`): reads the saved `mrps.theme` or the OS preference, then sets `<html data-mrps-theme="light|dark">`, `color-scheme`, and every `meta[name="theme-color"]` (`#f5f5f7` light / `#000000` dark) before anything paints — no flash, no light notch on a dark page.
- **`AppProviders`** keeps `<html>`, `color-scheme` and `theme-color` in sync whenever the theme changes (including inside the View Transition callback, so the circular reveal screenshot already carries the new background). This is what makes Safari's Liquid Glass toolbar and Chrome's address bar tint themselves to match the site rather than the OS.
- **Live OS follow until pinned:** with no saved choice, a `prefers-color-scheme` change (e.g. system switching to dark at sunset) flips the whole site + browser chrome live; once the visitor taps Dark/Light, that choice is saved and wins.
- `html`/`body` backgrounds and the overscroll area are driven by `html[data-mrps-theme]`; all dark token rules match `:is(.mrps-root[data-may-theme="dark"], html[data-mrps-theme="dark"] .mrps-root)` so the first paint is already dark before hydration.

## Photos & delivery
- **Library:** 136 real photographs in eight collections (Astrophotography & Night Sky 4 · Light Painting & Long Exposure 12 · Architecture & Heritage 17 · Macro, Nature & Wildlife 25 · Water, Reflections & High Speed 13 · Street, Documentary & Culture 17 · Landscapes, Sunsets & Skies 31 · Creative, Abstract & Still Life 17). Titles come from the original filenames; nothing is invented (no fake locations, years or EXIF).
- **Format — AVIF only:** AVIF is the smallest modern photo format and is supported by every current browser (Chrome/Edge 85+, Firefox 93+, Safari 16.1+, iOS/Android 16.1+). The JPEG fallback was deliberately dropped — it added 6.3 MB of build weight that modern browsers never requested; browsers too old to decode AVIF simply show the alt text. (`public/og.jpg` stays JPEG because social link-preview platforms require it.)
- **Sizes:** AVIF `480w` (cards on phones), `800w` (retina cards / tablets), and a master up to `1280w` for the lightbox (originals above 1280w are downscaled; small originals only get the widths they actually have). Quality 45 at 480w, 50 at 800w+.
- **Numbers:** 26.0 MB originals → **390 AVIF files, 11.36 MB on disk (56% smaller, 390 files)**. A 480w card averages ~10 KB, an 800w variant ~28 KB, a 1280w master ~67 KB (largest photo 157 KB). The gallery's first screen loads only 5 lazy photos on a phone (39 KB) or 13 on desktop (142 KB); the whole built site is **14.36 MB across 484 files** — photos 11.36 MB (79.1%), everything else 3.01 MB across 94 files (20.9%).
- **Gallery UX:** nine filter chips (All + eight collections) scroll horizontally on phones, wrap on desktop; "All" groups photos under eight collection headings with counts. Cards are lazy-loaded `<img srcset="…avif" sizes="…">` elements with explicit width/height; `PhotoPicture` is the single image renderer for hero, home previews, grid cards and the lightbox.
- **Lightbox:** one universal viewer over all 136 photos, regardless of which chip is active. Opening any photo (from "All" or from a single collection chip) starts at that photo's place in the library; Previous / Next, arrow keys and swipes then walk photos 1 → 136 in collection order, crossing from one collection into the next (the sheet's collection label changes with it) and wrapping from 136 back to 1. Deep-links via `/gallery?photo=<id>` (opens at that photo's place in the library), double-tap/double-click zoom, share link, robot counter. All images are served from `/photography/<collection>/<slug>-<width>.avif`.
- **Pipeline:** `npm run photos:build -- <source-folder>` (`scripts/build-photos.mjs`, sharp) rebuilds the AVIF library, manifest (`config/gallery.generated.ts`) and `og.jpg` from the original category folders — no manual steps.

## Robot buddy (Dynamic Island in the header pill)
- A living little character inside the header capsule. **Everything stays inside the capsule** — no bubble, no outer glow, no overlap with the name, nav or moon/sun theme button. Checked at 320 / 340 / 350 / 360 / 365 / 366 / 375 / 380 / 390 / 400 / 401 / 1024 / 1099 / 1100 / 1440 px.
- **Expressive eyebrows (Clippy-inspired, kept on a short leash):** two small rounded brows sit above the eyes. They ride up and down with the gaze (`--bot-brow-amp`), lift on hover and keyboard focus, arch upward with a grin on happy, one brow pops for a cheeky wink, both jump for surprise on wow, and droop when sleepy. When idle, JS flashes a brow every 3.2–7.6 s — either a soft “oh?” with both brows or a curious one-brow “hmm?”. No body, no screen-wandering, no unsolicited popups: the Clippy energy lives entirely in the face.
- **Light mode “day face”:** ink capsule, oval white eyes, full-size rounded brows (8 × 2.5 px), curved smile, honey-gold cheeks and a thin honey inner ring on reactions. Playful: quick random blinks, more fidgets.
- **Dark mode “night face”:** graphite capsule, rounder “moon” eyes, smaller softer silver-white brows (7 × 2 px), silver cheeks and a silver inner ring. Calmer: slower blinks, slower brow flashes, sleeps sooner and deeper.
- **Organic motion (JS-driven, not fixed CSS loops):** irregular blinks (1.4–4.8 s, occasional double-blinks, slow sleepy lids), random eye saccades whenever the pointer rests, pointer/touch tracking, gentle face lean toward wherever you look. Scroll glances hold while the page keeps moving (`--bot-y` stays ±0.9 until ~0.6 s after the last scroll tick).
- **Quick to react:** home sections count as active as soon as their top reaches 72% of the viewport, context changes land after a 30 ms debounce (first greeting 600 ms after hydration), and every transient word lasts ~1.75–1.9 s — so scrolling from the hero into My Work flips the capsule to “Work / Made! / Built” within ~150 ms instead of lingering on “Hello!”. Speech expands in 380 ms. Theme switch guard is only 800 ms after load.
- **Random, never canned:** phrases are drawn from small pools and never repeat back-to-back; poke reactions are random (happy / wink / wow) with varied words.
- **Boredom cycle:** after quiet time it fidgets, then gets sleepy (drooping lids, drooping brows, calm mouth); dozing long enough earns one quiet nudge word; any movement, tap or scroll wakes it with a little “Oh! Hi”. Reaching the very top after reading earns a happy hop (the hero section supplies the greet word); reaching the bottom earns a quiet smile.
- **Speech modes — the freed header room is passed to the face:**
  - **Banner (face + phrase):** tablets **641–899 px** and desktops **≥1060 px** show the face plus the full phrase inside the capsule (say max-width 11 rem); eyes follow the mouse, hover lifts it and wakes cheeks + brows, click pokes it. Tablets used to fall back to the word-only swap — now they get the full character.
  - **Compact (face + one tiny word):** phones **360–640 px** and the **900–1059 px** inline-nav band keep the face visible and reveal one short word beside it, type-on, capped at 6 characters (“Pics!”, “Hello?”, “Done!”, “Yay!”, “1/3”). The face is no longer swapped out while it talks.
  - **Tiny phones (<360 px):** there is no room for both, so the word stands in for the face inside the same capsule (as before, but with more clearance).
- **Bigger shell, bigger face:** desktop capsule 62 × 40 px (was 58 × 38), phones 54 × 36 px (was 48 × 32), tiny phones 40 × 30 px (was 36 × 28), and the face is scaled 1.06 everywhere. Measured worst-case clearance while speaking across 320 → 1440 px: **30 px at 320, 39 px at 360, 55 px at 390, 176+ px at 641–899, 36 px at 900, 35 px at 1060, 55 px at 1100, 89 px at 1440** — zero clipped words, zero overlaps, face hidden only below 360 px.
- **Narrow-phone header:** the brand name used to slide underneath the robot below ~375 px. Now the name is 15 px at ≤400 px and 14 px at ≤340 px (with a tighter header gap), which keeps the full name on one line with the avatar and plenty of air beside the robot even at 320 px — no stacking, no clipping, no overflow.
- **Reacts to:** home sections, routes, photo sheet counters (“1/3”), project sheet, copied email (“Done!”), saved contact (“Yay!”), photo link copied (“Done!”), Light ↔ Dark switching (“Dark” / “Light” in compact zones; “Lights on — day!”, “Day face on”, “Night face on”, “Lights off — night” in banner mode).
- **Haptics:** `lib/haptics.ts` gives a silent 5–12 ms tick on capable Android devices for tab changes, robot pokes, opening photos/projects, lightbox nav/zoom/share, theme toggle, copy email and save contact. Fires only during a real user gesture (`navigator.userActivation`).
- Respects `prefers-reduced-motion` (no blinking, hopping, saccades, brow flashes, idle timers, scroll hint bob or view-transition clip; brows stay still via `--bot-brow-amp: 0px`; verified: 0 blinks and 1 gaze state over 4 s).

## Motion
- May UI spring curves and press feedback; staggered hero entrance, soft page fade, scroll reveals, breathing hero photo, pulsing clock colon, folding tab bar, adaptive bottom sheets.
- **Circular theme reveal:** tapping the moon/sun button uses the View Transitions API — the new theme opens as a soft 560 ms circle clipped from the button (`::view-transition-old/new(root)` default crossfade disabled). Falls back to an instant swap when reduced motion is on or the API is missing.
- **Header reading-progress hairline:** a 2 px neutral line inside the header pill (`--mrps-progress` set on scroll) fades in only after scrolling starts.
- **Mobile scroll cue:** a small “Scroll ⌄” hint under the hero buttons (phones only) that bobs gently and fades out after the first scroll.
- **Press & micro-feedback:** photo cards compress to 0.985 on press; lightbox zoom chip and May buttons/cards keep their spring press; work rows and card arrows nudge on hover.
- **Toasts** drop in just below the floating header (`padding-block-start: 4.75rem`) so the brand, robot and moon/sun button stay visible.
- Everything respects `prefers-reduced-motion`.

## Routes
- `/` — hero, My work (4 featured rows), Photos (3 plates), Say hello. **Phones only:** short two-line bio + “More about me” link; hero photo stands alone (no caption bar); “See all …” links under Work/Photos move into the tab bar; footer keeps the copyright line only; “Scroll ⌄” cue under the hero buttons.
- `/work` — all projects as simple cards; each opens an adaptive May `Sheet` (bottom sheet with drag grabber on phones, centred dialog on desktop; deep-linkable via `?project=`).
- `/gallery` — 136 photos in eight collections with filter chips (horizontal scroll on phones); each collection gets its own titled grid when “All” is active, and a chip narrows the grid to one collection. Shared adaptive photo sheet (bottom sheet on phones, dialog on desktop): opening any photo, from any chip, starts the universal viewer at that photo’s place in the library — Previous / Next, keyboard arrows and swipes walk all 136 photos 1 → 136 in collection order (crossing every collection) and wrap from 136 back to 1. Double-tap / double-click zoom around the tapped point with a 2.2× scale + 44 px zoom chip, Share copies `/gallery?photo=<id>` and robot says “Done!”, big Previous · Share · Close · Next buttons in a 2×2 grid on phones.
- `/about` — portrait, story, quick facts.
- `/connect` — email card with Email me / Copy email (“Copied” + check + toast + robot) / Save contact (downloads `Mani-Ratan-Singh.vcf` with name, email, links, location, motto; button flips to “Saved” + robot “Yay!”), plus GitHub, Instagram, mrps.in.
- `/vault` — opens directly, no passcode wall; shows a calm "The vault is open" placeholder until private links and access control are enabled.
- `⌘K` — optional keyboard command palette (no visible button).
- Installable: PWA manifest + Apple web-app metadata so the site can be added to a phone home screen.
