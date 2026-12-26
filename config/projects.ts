/**
 * =========================================================================
 * MANI RATAN SINGH — PROJECTS (synced from github.com/maniratansingh)
 * =========================================================================
 *
 * Last synced: 27 December 2026 — every public repository is represented
 * here once (18 projects). Private repositories are intentionally excluded.
 *
 * HOW TO ADD A NEW PROJECT:
 * 1. Duplicate an entry below and paste it into the `projects` array.
 * 2. Fill in the fields:
 *    - `id`: Unique kebab-case slug (e.g., "my-new-app")
 *    - `title`: Main title of the project
 *    - `subtitle`: One-line summary
 *    - `category`: "Web & Design" | "Embedded Systems" | "Applied AI" | "Open Source" | "Community & Health"
 *    - `year`: Year of creation (e.g., "2026")
 *    - `description`: Detailed paragraph about the project
 *    - `highlights`: 2-4 key features or technical accomplishments
 *    - `technologies`: Array of tech stack tags (e.g., ["C++", "Next.js", "RP2040"])
 *    - `featured`: Set to `true` to show it on the home page (four slots)
 *    - `status`: "Live" | "Active" | "Archived"
 *    - `link`: Optional live URL or write-up
 *    - `github`: Optional GitHub repository URL
 * 3. Save this file — it instantly appears across the site, search and JSON-LD.
 */

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: "Web & Design" | "Embedded Systems" | "Applied AI" | "Open Source" | "Community & Health";
  year: string;
  description: string;
  highlights: string[];
  technologies: string[];
  link?: string;
  github?: string;
  featured: boolean;
  status: "Live" | "Active" | "Archived";
}

export const projects: ProjectItem[] = [
  {
    id: "drishti-medical-store",
    title: "Drishti Medical Store",
    subtitle: "Medicine availability search for an eye hospital store in Basti",
    category: "Community & Health",
    year: "2026",
    description:
      "A fast, static ophthalmic discovery and availability enquiry website for Drishti Medical Store in Basti, Uttar Pradesh. Built on Cloudflare Pages and Workers with zero build tooling, it lets patients and hospital visitors search 4,291 ophthalmic products in English or Hindi before collecting them at the counter.",
    highlights: [
      "Hybrid client-side search across 4,291 ophthalmic products in English and Hindi",
      "Crawlable medicine pages, sitemap, llms.txt and a read-only public JSON API",
      "Rate-limited Telegram enquiry alerts through Cloudflare Workers — enquiry only, no online payments",
    ],
    technologies: ["Cloudflare Workers", "Vanilla JavaScript", "May UI CSS", "Static SEO"],
    link: "https://dms.piecs.org/",
    github: "https://github.com/maniratansingh/drishti-medical-store",
    featured: true,
    status: "Live",
  },
  {
    id: "esp32c3-universal-remote",
    title: "ESP32-C3 Universal BLE Remote",
    subtitle: "A tiny offline trackpad, keyboard and media remote",
    category: "Embedded Systems",
    year: "2026",
    description:
      "A universal Bluetooth LE HID remote that runs entirely on an ESP32-C3 Mini. Your phone opens a self-contained web UI served from the chip's own Wi-Fi hotspot and becomes a smooth 111 Hz trackpad, a live three-layer QWERTY keyboard, a media and volume bar, and a per-device shortcut pad — no companion app, no internet, no external server.",
    highlights: [
      "111 Hz smooth cursor over a compact binary WebSocket, with no stutter on the shared radio",
      "One composite BLE 5.0 HID report map for macOS, Windows, Android phones and Android car stereos",
      "100% offline UI stored in flash, one firmware dependency (NimBLE-Arduino), MIT licensed",
    ],
    technologies: ["ESP32-C3", "Arduino C++", "BLE 5.0 HID", "WebSockets"],
    github: "https://github.com/maniratansingh/esp32c3-universal-remote",
    featured: true,
    status: "Active",
  },
  {
    id: "water-tank",
    title: "Water Tank Level Monitor",
    subtitle: "A ₹490 ESP8266 water level monitor with a live dashboard",
    category: "Embedded Systems",
    year: "2026",
    description:
      "A budget DIY water tank monitor running entirely on an ESP8266 with a JSN-SR04M waterproof ultrasonic sensor. It serves a real-time WebSocket dashboard straight from flash — no cloud, no app, no internet needed — with a Liquid Glass tank visual, sensor glitch filtering and no-data protection.",
    highlights: [
      "Whole build costs around ₹490: NodeMCU, waterproof ultrasonic sensor and a junction box",
      "Live stochastic water simulation and level dashboard served from the ESP8266 itself",
      "Sensor jump filter, reconnect guard and 500 ms watchdog for calm, trustworthy readings",
    ],
    technologies: ["ESP8266", "Arduino C++", "WebSockets", "Vanilla JavaScript"],
    link: "https://maniratansingh.github.io/water-tank/",
    github: "https://github.com/maniratansingh/water-tank",
    featured: true,
    status: "Live",
  },
  {
    id: "shairdisplay",
    title: "ShairDisplay",
    subtitle: "AirPlay 2 now-playing display and precision diagnostics",
    category: "Web & Design",
    year: "2026",
    description:
      "A room-scale Now Playing display and vintage hi-fi diagnostics monitor for Shairport Sync (AirPlay 2) on Raspberry Pi and Linux. It pairs album-art colour extraction with real hardware telemetry — AirPlay volume, ALSA DAC buffer depth and an IEEE 1588 PTP clock oscilloscope — on a 24/7 kiosk screen.",
    highlights: [
      "Microsecond-accurate progress via D-Bus MPRIS with smooth 60 FPS monotonic interpolation",
      "Dual analogue VU meters reading live AirPlay volume and DAC buffer depth — zero fake data",
      "Kiosk-hardened: boots into full screen, auto-recovers Chromium and wakes the display when music starts",
    ],
    technologies: ["JavaScript", "Python", "Shairport Sync", "D-Bus MPRIS"],
    link: "https://maniratansingh.github.io/ShairDisplay/",
    github: "https://github.com/maniratansingh/ShairDisplay",
    featured: true,
    status: "Live",
  },
  {
    id: "santkabir-fleet-shield",
    title: "Sant Kabir Fleet Shield",
    subtitle: "Live fleet command wallboard for eye hospital outreach vans",
    category: "Community & Health",
    year: "2026",
    description:
      "A real-time outreach fleet command wallboard built for Sant Kabir Eye Hospital in Basti. Ambulances and vision screening vans stream their positions from a private Android client to a serverless Cloudflare Worker and Durable Object, drawing live routes on a TV kiosk map.",
    highlights: [
      "100% serverless on Cloudflare Workers with a single SQLite-backed Durable Object",
      "Live WebSocket fleet updates, 60-second snapshots and village routes from one hospital base",
      "MapLibre + React wallboard with TV kiosk mode and a 3D vehicle view",
    ],
    technologies: ["Cloudflare Workers", "Durable Objects", "React", "MapLibre"],
    github: "https://github.com/maniratansingh/santkabir-fleet-shield",
    featured: false,
    status: "Active",
  },
  {
    id: "mrps-telemetry",
    title: "MRPS Telemetry",
    subtitle: "Read-only Linux telemetry API and dashboard in one Debian package",
    category: "Open Source",
    year: "2026",
    description:
      "A self-contained Linux telemetry product: a read-only collector and API plus a Liquid Glass dashboard, shipped as one .deb package and run as one systemd service. It reads /proc, /sys, smartctl, WireGuard, Tailscale and NVIDIA data and pushes updates over Server-Sent Events twice a second.",
    highlights: [
      "One package, one process, one systemd service — API and dashboard talk over loopback",
      "Live Server-Sent Events updates at 2 Hz with automatic HTTP polling fallback",
      "Strictly read-only with no shell endpoints, no stored credentials and a signed APT repository",
    ],
    technologies: ["TypeScript", "Node.js", "Linux /proc", "Server-Sent Events"],
    github: "https://github.com/maniratansingh/mrps-telemetry",
    featured: false,
    status: "Active",
  },
  {
    id: "open-map-india",
    title: "OpenMapIndia",
    subtitle: "Offline rural routing and health infrastructure atlas for India",
    category: "Open Source",
    year: "2026",
    description:
      "A 100% GitHub-native geocompute atlas covering every state, district and village in India with zero backend and zero API keys. Pick a village to see its nearest emergency hospital, nearest arterial highway and district health-access scores — all precomputed offline and drawn in the browser.",
    highlights: [
      "35 states and UTs, 594 districts, 373,988 settlements and 128,062 health facilities",
      "0 ms client-side search over a static index, with no external geocoder or routing API",
      "Runs free forever on GitHub Pages; a separate vps-heavy branch adds dense turn-by-turn routing",
    ],
    technologies: ["Vanilla JavaScript", "WebGL", "Python", "GeoJSON"],
    link: "https://maniratansingh.github.io/open-map-india/",
    github: "https://github.com/maniratansingh/open-map-india",
    featured: false,
    status: "Live",
  },
  {
    id: "ayodhya-phaco-center",
    title: "Ayodhya Phaco Center",
    subtitle: "Official website for an eye care and cataract surgery centre",
    category: "Community & Health",
    year: "2026",
    description:
      "A fast, fully static website for Ayodhya Phaco Center with a dynamic appointment booking flow that sends requests to hospital staff through a Telegram bot. Built with plain HTML, CSS and JavaScript for near-instant loading on any phone.",
    highlights: [
      "Appointment booking with automated Telegram notifications for hospital staff",
      "Zero layout shift, preloaded core assets and no framework weight",
      "Clear information on eye diagnostics, cataract surgery and PM-JAY free care",
    ],
    technologies: ["HTML5", "CSS3", "Vanilla JavaScript", "Telegram Bot API"],
    link: "https://ayodhyaphacocenter.piecs.org/",
    github: "https://github.com/maniratansingh/ayodhya-phaco-center",
    featured: false,
    status: "Live",
  },
  {
    id: "sunbeam-eye-hospital",
    title: "Sunbeam Eye Hospital",
    subtitle: "Official website for a comprehensive eye hospital in Sultanpur",
    category: "Community & Health",
    year: "2026",
    description:
      "A fast, fully static website for Sunbeam Eye Hospital in Sultanpur, Uttar Pradesh, with online appointment requests routed to staff via Telegram and clear details on eye treatments and PM-JAY support.",
    highlights: [
      "Appointment booking with automated Telegram notifications for hospital staff",
      "Sub-second static pages with preloaded assets and zero layout shift",
      "Information on laser treatments, surgery and PM-JAY free surgical care",
    ],
    technologies: ["HTML5", "CSS3", "Vanilla JavaScript", "Telegram Bot API"],
    link: "https://sunbeameyehospital.piecs.org/",
    github: "https://github.com/maniratansingh/sunbeam-eye-hospital",
    featured: false,
    status: "Live",
  },
  {
    id: "sant-kabir-eye-hospital",
    title: "Sant Kabir Eye Hospital",
    subtitle: "Official website for an award-winning eye hospital in Basti",
    category: "Community & Health",
    year: "2026",
    description:
      "A fast, fully static website for Sant Kabir Eye Hospital in Basti, Uttar Pradesh, with online appointment requests routed to staff via Telegram and clear details on eye care, diagnostics and PM-JAY support.",
    highlights: [
      "Appointment booking with automated Telegram notifications for hospital staff",
      "Sub-second static pages with preloaded assets and zero layout shift",
      "Information on cataract surgery, diagnostics and cashless PM-JAY care",
    ],
    technologies: ["HTML5", "CSS3", "Vanilla JavaScript", "Telegram Bot API"],
    link: "https://santkabireyehospital.piecs.org/",
    github: "https://github.com/maniratansingh/sant-kabir-eye-hospital",
    featured: false,
    status: "Live",
  },
  {
    id: "jellyfin-liquid-glass",
    title: "Jellyfin Liquid Glass",
    subtitle: "A fluid, Apple-inspired glass theme for Jellyfin media servers",
    category: "Web & Design",
    year: "2026",
    description:
      "A luxury Liquid Glass CSS theme for Jellyfin, built on the Abyss Jellyfin foundation by AumGupta. It layers refracting frosted panels, an 8-colour shifting mesh backdrop, floating pill-shaped player controls and a calm three-button media detail page over the whole web client.",
    highlights: [
      "Deep frosted glass panels with specular sheens and an animated 8-colour mesh gradient",
      "Detached floating player pills, a glass play orb and an ultra-thin overlay scrollbar",
      "Lighter blur budgets for mobile clients, with reduced-motion respected",
    ],
    technologies: ["CSS Architecture", "Glassmorphism", "Jellyfin Web"],
    github: "https://github.com/maniratansingh/jellyfin-liquid-glass",
    featured: false,
    status: "Live",
  },
  {
    id: "aesthetic-music-player",
    title: "MRPS Music — Web Vinyl Player",
    subtitle: "A web music player with a spinning vinyl record and WebGL backdrop",
    category: "Web & Design",
    year: "2026",
    description:
      "A glassy web audio player built around an interactive vinyl turntable, a procedural WebGL ambient shader, structured playlists and an installable PWA shell. It also supports car and steering-wheel controls through the Media Session API.",
    highlights: [
      "Interactive vinyl turntable with a WebGL 2.0 fluid ambient shader and physical tonearm",
      "Installable PWA with service worker and a standalone app window",
      "Media Session controls for car dashboards, steering wheels and lock screens",
    ],
    technologies: ["WebGL", "Web Audio API", "PWA", "Media Session API"],
    link: "https://maniratansingh.github.io/aesthetic-music-player/",
    github: "https://github.com/maniratansingh/aesthetic-music-player",
    featured: false,
    status: "Live",
  },
  {
    id: "mani-ratan-singh",
    title: "Mani Ratan Singh — Personal Website",
    subtitle: "The calm, mobile-first site you are reading right now",
    category: "Web & Design",
    year: "2026",
    description:
      "This website: a quiet, readable personal home for work, photography and contact. It is built with Next.js, React and the May UI design system, with a restrained Liquid Glass layer, a theme that switches with a circular reveal, and a little robot companion living in the header.",
    highlights: [
      "Mobile-first with large readable type, 48px+ touch targets, light and dark themes",
      "May UI components with a restrained Liquid Glass header, tab bar and bottom sheets",
      "Reactive header robot, circular View Transitions theme switch and installable PWA metadata",
    ],
    technologies: ["Next.js", "React", "TypeScript", "May UI"],
    link: "https://maniratansingh.com",
    github: "https://github.com/maniratansingh/mani-ratan-singh",
    featured: false,
    status: "Live",
  },
  {
    id: "mrps-hub",
    title: "mrps.in — The Technical Lab",
    subtitle: "My engineering workbench and digital archive",
    category: "Web & Design",
    year: "2026",
    description:
      "My open engineering workbench at mrps.in — homelab notes, hardware write-ups, photography archives and project pages. Built with plain HTML and CSS, a small Pandoc pipeline and Cloudflare Pages, with parallel files made for humans and machines.",
    highlights: [
      "Plain HTML, CSS and a small Pandoc build — no front-end framework",
      "Readable pages alongside llms.txt, sitemap and robots.txt for machines",
      "Collects hardware write-ups, blog posts and project notes in one archive",
    ],
    technologies: ["HTML", "CSS", "Pandoc", "Cloudflare Pages"],
    link: "https://mrps.in",
    github: "https://github.com/maniratansingh/me",
    featured: false,
    status: "Live",
  },
  {
    id: "wificlock",
    title: "ESP8266 Smart LED Matrix Clock",
    subtitle: "A Wi-Fi LED matrix clock with NTP time, weather and a web dashboard",
    category: "Embedded Systems",
    year: "2026",
    description:
      "A feature-rich smart clock built on an ESP8266 NodeMCU driving a MAX7219 LED matrix. It keeps IST time over NTP, shows morning weather from Open-Meteo, scrolls birthday and holiday greetings, and exposes a mobile web dashboard for messages and settings.",
    highlights: [
      "NTP time sync in IST with a custom 3×5 font and seconds animation",
      "Morning weather from Open-Meteo plus built-in holiday and birthday greetings",
      "Smooth horizontal scrolling across chained MAX7219 matrices with a web dashboard",
    ],
    technologies: ["ESP8266", "Arduino C++", "MAX7219", "Open-Meteo API"],
    github: "https://github.com/maniratansingh/wificlock",
    featured: false,
    status: "Active",
  },
  {
    id: "rp2040-oled-macropad",
    title: "RP2040 OLED Macropad",
    subtitle: "16-key Wi-Fi macro pad with an OLED screen and rotary encoder",
    category: "Embedded Systems",
    year: "2026",
    description:
      "A 16-key USB macro pad built with CircuitPython on a Raspberry Pi Pico W, a 128×64 SSD1306 OLED, a rotary encoder and an embedded Wi-Fi web UI. It handles macOS shortcuts, media controls and remote browser commands, with a stability-hardened branch that keeps everything responsive under rapid input.",
    highlights: [
      "4×4 keypad, rotary encoder and an OLED showing volume, last action and Wi-Fi address",
      "Wi-Fi web UI to control the pad from any phone or browser on the local network",
      "Edge-detected debouncing, OLED throttling and protected I2C/USB calls for reliability",
    ],
    technologies: ["RP2040", "CircuitPython", "SSD1306 OLED", "Wi-Fi"],
    link: "https://mrps.in/projects/rp2040-oled-macropad/",
    github: "https://github.com/maniratansingh/rp2040-oled-macropad",
    featured: false,
    status: "Active",
  },
  {
    id: "gpsclock",
    title: "High-Precision GPS Clock",
    subtitle: "Arduino GPS clock with OLED telemetry and a MAX7219 display",
    category: "Embedded Systems",
    year: "2026",
    description:
      "A dual-display GPS clock built on an Arduino Nano with a Neo-6M GPS module, MAX7219 LED matrix and SSD1306 OLED. It syncs time from satellites, shows live latitude, longitude, speed and altitude, and keeps ticking on its internal oscillator if the fix drops.",
    highlights: [
      "Anti-freeze fallback: the internal oscillator keeps time under bridges or when GPS is lost",
      "Persistent last-known location, split 2D/3D fix logic and Null Island defense",
      "Silent-window I2C sync and cached MAX7219 updates keep the 64-byte serial buffer safe",
    ],
    technologies: ["Arduino C++", "Neo-6M GPS", "MAX7219", "SSD1306 OLED"],
    link: "https://mrps.in/projects/gpsclock/",
    github: "https://github.com/maniratansingh/gpsclock",
    featured: false,
    status: "Active",
  },
  {
    id: "image-compressor-mrps",
    title: "Offline Image Compressor for Android",
    subtitle: "Privacy-first image compression that runs entirely on your phone",
    category: "Open Source",
    year: "2026",
    description:
      "An offline Android utility that compresses photos directly on-device — no internet, no accounts, no analytics, nothing uploaded. Choose the output dimensions and quality, then save the smaller file.",
    highlights: [
      "100% offline processing on the phone's own processor",
      "No tracking, no analytics and no accounts required",
      "Customizable dimensions and quality for every image",
    ],
    technologies: ["Kotlin", "Android", "Image Processing"],
    link: "https://mrps.in/projects/image-compressor-mrps/",
    github: "https://github.com/maniratansingh/Image-Compressor-MRPS",
    featured: false,
    status: "Live",
  },
];
