"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { useThemeMode } from "@/components/providers/AppProviders";
import { tapFeedback } from "@/lib/haptics";

type BotMood = "idle" | "happy" | "wink" | "wow" | "sleepy";

const SECTION_DESKTOP: Record<string, string[]> = {
  hero: ["Hi! Welcome", "Welcome!", "Nice to see you!"],
  work: ["My work", "Things I made", "My projects"],
  photos: ["Photos!", "Nice shots!", "After dark"],
  contact: ["Say hello!", "Say hi!", "Let’s talk"],
};
const SECTION_COMPACT: Record<string, string[]> = {
  hero: ["Hi!", "Hello!", "Hey!"],
  work: ["Work", "Made!", "Built"],
  photos: ["Pics!", "Shots", "Dark!"],
  contact: ["Hello!", "Hiya!", "Talk!"],
};

const ROUTE_DESKTOP: Record<string, string[]> = {
  "/": ["Hi! Welcome", "Welcome!", "Nice to see you!"],
  "/work": ["My work", "Things I made", "My projects"],
  "/gallery": ["Photos!", "Nice shots!", "After dark"],
  "/about": ["About me", "A little about me", "Who I am"],
  "/connect": ["Say hello!", "Say hi!", "Let’s talk"],
  "/vault": ["Private links", "The vault", "Private shelf"],
};
const ROUTE_COMPACT: Record<string, string[]> = {
  "/": ["Hi!", "Hello!", "Hey!"],
  "/work": ["Work", "Made!", "Built"],
  "/gallery": ["Pics!", "Shots", "Dark!"],
  "/about": ["About", "Me!", "Hiya!"],
  "/connect": ["Hello!", "Hiya!", "Talk!"],
  "/vault": ["Vault", "Links!", "Shhh!"],
};

const POKES_DESKTOP: Array<{ text: string; mood: BotMood }> = [
  { text: "Hello!", mood: "happy" },
  { text: "Nice to see you!", mood: "wink" },
  { text: "Have a lovely day!", mood: "wow" },
  { text: "Hehe!", mood: "wink" },
  { text: "Hi again!", mood: "happy" },
  { text: "Oh! Hello!", mood: "wow" },
];
const POKES_COMPACT: Array<{ text: string; mood: BotMood }> = [
  { text: "Hi!", mood: "happy" },
  { text: "Hello!", mood: "wink" },
  { text: "Nice!", mood: "wow" },
  { text: "Hey!", mood: "wink" },
  { text: "More!", mood: "happy" },
  { text: "Oh!", mood: "wow" },
];

const WAKE_DESKTOP_LIGHT = ["Oh! Hi!", "I’m awake!", "Welcome back!"];
const WAKE_DESKTOP_DARK = ["Oh! Hello…", "I’m awake.", "Welcome back."];
const WAKE_COMPACT_LIGHT = ["Oh! Hi", "Up!", "Hey!"];
const WAKE_COMPACT_DARK = ["Hi…", "Up!", "Hey."];

const NUDGE_DESKTOP_LIGHT = ["Still here!", "Take your time.", "I’m here!"];
const NUDGE_DESKTOP_DARK = ["Still here…", "Quiet night…", "Take your time."];
const NUDGE_COMPACT_LIGHT = ["Hi?", "Here!", "Hello?"];
const NUDGE_COMPACT_DARK = ["Hi…", "Here…", "Hello?"];

const LOOK_TARGETS: Array<[number, number]> = [
  [-0.85, -0.35],
  [-0.45, 0.3],
  [0.0, -0.55],
  [0.35, -0.4],
  [0.85, 0.25],
  [0.45, 0.5],
  [-0.55, 0.1],
  [0.1, 0.15],
  [0.0, 0.0],
];

function rnd(min: number, max: number) {
  return min + Math.random() * (max - min);
}

function pick<T>(list: T[], avoid?: T): T {
  if (list.length === 1) return list[0];
  let choice = list[Math.floor(Math.random() * list.length)];
  for (let i = 0; i < 6 && choice === avoid; i += 1) {
    choice = list[Math.floor(Math.random() * list.length)];
  }
  return choice;
}

/** On narrow screens the capsule swaps its face for one tiny word, so it never
 *  grows over the name. Desktop has room for the full phrase beside the face. */
function compactWord(text: string) {
  const photo = /^Photo (\d+) of (\d+)$/.exec(text);
  if (photo) return `${photo[1]}/${photo[2]}`;
  if (text === "Nice project!") return "Nice!";
  if (text === "Contact saved!") return "Yay!";
  if (text === "Email copied!" || text === "Link copied!") return "Done!";
  // Anything unexpectedly long never gets a chance to crowd the brand.
  return text.length > 6 ? "Hi!" : text;
}

interface BotEventDetail {
  id?: string;
  message?: string;
  sticky?: boolean;
  clear?: boolean;
}

function usePrefersReducedMotion() {
  return React.useCallback(() => {
    return (
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }, []);
}

/**
 * The header-pill robot companion — an organic little character.
 * - Natural, irregular blinking (single, double, sleepy-slow) scheduled in JS.
 * - Random eye saccades whenever the pointer rests, plus pointer / touch / scroll
 *   tracking so the face leans and looks toward whatever you do.
 * - Expressive eyebrows (Clippy-inspired): they ride with the gaze, lift on
 *   hover, jump for "wow", arch for "happy", cock for "wink", droop when
 *   sleepy, and flash on their own when idle.
 * - Light "day face": ink capsule, oval eyes, honey cheeks. Dark "night face":
 *   graphite capsule, round moon eyes, silver cheeks, sleeps sooner and deeper.
 * - Tablets (641–899px) and desktops (≥1060px) show the face plus a short
 *   phrase inside the capsule. Phones and the 900–1059px nav band use a tiny
 *   word — beside the face from 360px up, and as a stand-in for the face on
 *   tiny screens (<360px) so nothing ever collides.
 * - Random phrases (never the same twice in a row), random poke reactions,
 *   and a gentle boredom cycle: it looks around, gets sleepy, dozes, wakes up
 *   with a little "Oh! Hi!" when you come back, or nudges you with a tiny word.
 * - Everything happens inside its capsule; no bubble, no glow, no bleed.
 */
export function BotBuddy() {
  const pathname = usePathname() ?? "/";
  const current = pathname.replace(/\.html$/, "").replace(/\/+$/, "") || "/";
  const isHome = current === "/";
  const { mode: themeMode } = useThemeMode();
  const prefersReducedMotion = usePrefersReducedMotion();

  const [compact, setCompact] = React.useState(false);
  const [section, setSection] = React.useState("hero");
  const [message, setMessage] = React.useState<string | null>(null);
  const [mood, setMood] = React.useState<BotMood>("idle");

  const botRef = React.useRef<HTMLButtonElement>(null);
  const messageTimer = React.useRef<number | null>(null);
  const moodTimer = React.useRef<number | null>(null);
  const stickyRef = React.useRef<{ id: string; message: string } | null>(null);
  const contextKeyRef = React.useRef<string>("");
  const variantMemory = React.useRef<Record<string, string>>({});
  const lastPointerRef = React.useRef(0);
  const lastActivityRef = React.useRef(Date.now());
  const lastYRef = React.useRef(0);
  const scrollLookTimer = React.useRef<number | null>(null);
  const lastPokeRef = React.useRef<string | null>(null);
  const mountedAtRef = React.useRef(0);
  const previousThemeRef = React.useRef<string | null>(null);
  const sleepyRef = React.useRef(false);
  const busyRef = React.useRef(false);
  const messageRef = React.useRef<string | null>(null);

  busyRef.current = Boolean(message) || (mood !== "idle" && mood !== "sleepy") || Boolean(stickyRef.current);
  messageRef.current = message;

  React.useEffect(() => {
    mountedAtRef.current = Date.now();
    lastActivityRef.current = Date.now();
    // Compact speech (short word beside the face): phones and the narrow
    // desktop band where the inline nav shares the header. Tablets (641–899)
    // and wide desktops (≥1060) have room for the full face + phrase banner.
    const mq = window.matchMedia("(max-width: 640px), (min-width: 900px) and (max-width: 1059px)");
    const update = () => setCompact(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const sayVariant = React.useCallback((key: string, options: string[]) => {
    const shown = pick(options, variantMemory.current[key]);
    variantMemory.current[key] = shown;
    return shown;
  }, []);

  const setMoodBriefly = React.useCallback((next: BotMood, duration: number) => {
    setMood(next);
    if (moodTimer.current) window.clearTimeout(moodTimer.current);
    moodTimer.current = window.setTimeout(() => setMood("idle"), duration);
  }, []);

  const flash = React.useCallback(
    (text: string, duration = 1900, nextMood: BotMood = "happy") => {
      const shown = compact ? compactWord(text) : text;
      lastActivityRef.current = Date.now();
      setMessage(shown);
      setMoodBriefly(nextMood, nextMood === "happy" ? 1120 : 1380);
      if (messageTimer.current) window.clearTimeout(messageTimer.current);
      messageTimer.current = window.setTimeout(() => {
        if (!stickyRef.current) setMessage(null);
      }, duration);
      return shown;
    },
    [compact, setMoodBriefly],
  );

  const wakeFromSleepy = React.useCallback(() => {
    lastActivityRef.current = Date.now();
    if (!sleepyRef.current) return;
    sleepyRef.current = false;
    if (stickyRef.current || messageRef.current) {
      setMoodBriefly("wow", 950);
      return;
    }
    const pool =
      themeMode === "dark"
        ? compact
          ? WAKE_COMPACT_DARK
          : WAKE_DESKTOP_DARK
        : compact
          ? WAKE_COMPACT_LIGHT
          : WAKE_DESKTOP_LIGHT;
    flash(pick(pool), 1800, "wow");
  }, [compact, flash, setMoodBriefly, themeMode]);

  /* ---------- Home page: follow whichever section has arrived on screen ---------- */
  React.useEffect(() => {
    if (!isHome) return;
    const ids = ["hero", "work", "photos", "contact"];
    const compute = () => {
      let next = "hero";
      for (const id of ids) {
        const el = document.querySelector(`[data-bot="${id}"]`);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= window.innerHeight * 0.72) next = id;
      }
      setSection(next);
    };
    compute();
    window.addEventListener("scroll", compute, { passive: true });
    window.addEventListener("resize", compute);
    return () => {
      window.removeEventListener("scroll", compute);
      window.removeEventListener("resize", compute);
    };
  }, [isHome, current]);

  /* ---------- Context announcements: random variant, never the same twice ---------- */
  const baseKey = isHome ? `home:${section}` : `route:${current}`;

  React.useEffect(() => {
    if (contextKeyRef.current === baseKey) return;
    const first = contextKeyRef.current === "";
    const timer = window.setTimeout(
      () => {
        contextKeyRef.current = baseKey;
        if (stickyRef.current) return;
        sleepyRef.current = false;
        const options = isHome
          ? (compact ? SECTION_COMPACT : SECTION_DESKTOP)[section]
          : (compact ? ROUTE_COMPACT : ROUTE_DESKTOP)[current];
        const text = sayVariant(baseKey, options ?? ["Hi!"]);
        const photoContext = section === "photos" || current === "/gallery";
        const nextMood: BotMood =
          pick(photoContext ? ["wow", "happy"] : ["happy", "wink", "happy"]) as BotMood;
        flash(text, 1750, nextMood);
      },
      first ? 600 : 30,
    );
    return () => window.clearTimeout(timer);
  }, [baseKey, compact, current, flash, isHome, sayVariant, section]);

  /* ---------- Light ↔ dark switch: different faces, different words ---------- */
  React.useEffect(() => {
    if (previousThemeRef.current === null) {
      previousThemeRef.current = themeMode;
      return;
    }
    if (previousThemeRef.current === themeMode) return;
    previousThemeRef.current = themeMode;
    if (Date.now() - mountedAtRef.current < 800) return;

    const goingDark = themeMode === "dark";
    const text = compact
      ? goingDark
        ? "Dark"
        : "Light"
      : goingDark
        ? pick(["Night face on", "Lights off…", "Lights off — night"])
        : pick(["Lights on — day!", "Day face on", "Lights on!"]);
    sleepyRef.current = false;
    flash(text, 1800, goingDark ? "wink" : "wow");
  }, [themeMode, compact, flash]);

  /* ---------- Eyes follow pointer & touch; any input wakes a sleepy robot ---------- */
  React.useEffect(() => {
    const onMove = (event: PointerEvent) => {
      const el = botRef.current;
      if (!el) return;
      // A fingertip is not a resting pointer: touch input still moves the eyes,
      // but never counts as "the pointer is parked here".
      if (event.pointerType !== "touch") lastPointerRef.current = Date.now();
      lastActivityRef.current = Date.now();
      if (sleepyRef.current) wakeFromSleepy();
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const nx = Math.max(-1, Math.min(1, (event.clientX - cx) / 240));
      const ny = Math.max(-1, Math.min(1, (event.clientY - cy) / 190));
      el.style.setProperty("--bot-x", nx.toFixed(3));
      el.style.setProperty("--bot-y", ny.toFixed(3));
    };
    const onLeave = () => {
      const el = botRef.current;
      if (!el) return;
      el.style.setProperty("--bot-x", "0");
      el.style.setProperty("--bot-y", "0");
    };
    const onKey = () => {
      lastActivityRef.current = Date.now();
      if (sleepyRef.current) wakeFromSleepy();
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onMove, { passive: true });
    window.addEventListener("keydown", onKey);
    document.addEventListener("mouseleave", onLeave);
    window.addEventListener("blur", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onMove);
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("blur", onLeave);
    };
  }, [wakeFromSleepy]);

  /* ---------- Scroll: keep watching the page, hop at top, smile at bottom ---------- */
  React.useEffect(() => {
    let leftTop = false;
    let bottomDone = false;

    const onScroll = () => {
      const el = botRef.current;
      if (!el) return;
      lastActivityRef.current = Date.now();
      const wasSleepy = sleepyRef.current;
      if (wasSleepy) wakeFromSleepy();

      const y = window.scrollY;
      const now = Date.now();
      const max = document.documentElement.scrollHeight - window.innerHeight;

      // Eyes follow the scroll for as long as the page keeps moving.
      if (now - lastPointerRef.current > 700) {
        const dir = y >= lastYRef.current ? 0.9 : -0.9;
        el.style.setProperty("--bot-x", "0");
        el.style.setProperty("--bot-y", String(dir));
        if (scrollLookTimer.current) window.clearTimeout(scrollLookTimer.current);
        scrollLookTimer.current = window.setTimeout(() => {
          el.style.setProperty("--bot-y", "0");
        }, 620);
      }

      // Back at the very top after reading: a small happy hop. (The hero
      // section's own greeting supplies the words when the section changes.)
      if (y > 240) leftTop = true;
      if (leftTop && y <= 2) {
        leftTop = false;
        if (!wasSleepy) setMoodBriefly("happy", 1000);
      }

      // Reached the end of the page: a quiet, pleased smile (no words).
      if (max > 40 && y >= max - 3) {
        if (!bottomDone && !wasSleepy && !busyRef.current) {
          bottomDone = true;
          setMoodBriefly("happy", 1300);
        }
      } else if (max - y > 140) {
        bottomDone = false;
      }

      lastYRef.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (scrollLookTimer.current) window.clearTimeout(scrollLookTimer.current);
    };
  }, [setMoodBriefly, wakeFromSleepy]);

  /* ---------- Natural blinking + random eye saccades ---------- */
  React.useEffect(() => {
    if (prefersReducedMotion()) return;
    let disposed = false;
    const timers = new Set<number>();
    const later = (fn: () => void, ms: number) => {
      const id = window.setTimeout(() => {
        timers.delete(id);
        if (!disposed) fn();
      }, ms);
      timers.add(id);
      return id;
    };

    const scheduleBlink = (delay?: number) => {
      const wait = delay ?? rnd(1400, 4800) * (themeMode === "dark" ? 1.15 : 1);
      later(() => {
        const el = botRef.current;
        if (!el || document.hidden) {
          scheduleBlink();
          return;
        }
        const currentMood = el.getAttribute("data-mood");
        // Don't blink while the eyes are already squinting; try again shortly.
        if (currentMood && currentMood !== "sleepy") {
          scheduleBlink(rnd(260, 620));
          return;
        }
        const slow = currentMood === "sleepy" || (themeMode === "dark" && Math.random() < 0.28);
        el.setAttribute("data-blink-kind", slow ? "slow" : "quick");
        el.setAttribute("data-blink", "true");
        later(() => {
          el.removeAttribute("data-blink");
          el.removeAttribute("data-blink-kind");
          scheduleBlink();
          const doubled = Math.random() < 0.22;
          if (doubled) {
            later(() => {
              const el2 = botRef.current;
              if (!el2 || document.hidden) return;
              const m = el2.getAttribute("data-mood");
              if (m && m !== "sleepy") return;
              el2.setAttribute("data-blink-kind", "quick");
              el2.setAttribute("data-blink", "true");
              later(() => {
                el2.removeAttribute("data-blink");
                el2.removeAttribute("data-blink-kind");
              }, 80);
            }, rnd(120, 190));
          }
        }, slow ? rnd(220, 320) : rnd(75, 100));
      }, wait);
    };

    const scheduleGaze = () => {
      later(() => {
        const el = botRef.current;
        if (el && !document.hidden) {
          const pointerQuiet = Date.now() - lastPointerRef.current > 2000;
          const noTyping = Date.now() - lastActivityRef.current > 900;
          const currentMood = el.getAttribute("data-mood");
          const canLook = !currentMood || currentMood === "sleepy";
          if (pointerQuiet && noTyping && canLook) {
            const [tx, ty] = pick(LOOK_TARGETS);
            // small organic offset so it never lands on the exact same pixel
            const x = tx + rnd(-0.08, 0.08);
            const y = ty + rnd(-0.06, 0.06);
            el.style.setProperty("--bot-x", Math.max(-1, Math.min(1, x)).toFixed(3));
            el.style.setProperty("--bot-y", Math.max(-1, Math.min(1, y)).toFixed(3));
          }
        }
        scheduleGaze();
      }, rnd(620, 2700));
    };

    // Clippy-style brow talk: every few seconds a brow lifts on its own —
    // both brows in a soft "oh?", or just one in a curious "hmm?".
    const scheduleBrow = () => {
      later(() => {
        const el = botRef.current;
        if (!el || document.hidden || el.getAttribute("data-mood")) {
          scheduleBrow();
          return;
        }
        el.setAttribute("data-brow", Math.random() < 0.32 ? "cock" : "up");
        later(() => {
          botRef.current?.removeAttribute("data-brow");
          scheduleBrow();
        }, rnd(420, 640));
      }, rnd(3200, 7600) * (themeMode === "dark" ? 1.2 : 1));
    };

    scheduleBlink(1000);
    scheduleGaze();
    scheduleBrow();

    return () => {
      disposed = true;
      timers.forEach((id) => window.clearTimeout(id));
      timers.clear();
      const el = botRef.current;
      el?.removeAttribute("data-blink");
      el?.removeAttribute("data-blink-kind");
      el?.removeAttribute("data-brow");
    };
  }, [prefersReducedMotion, themeMode]);

  /* ---------- Idle life: fidgets, growing boredom, sleep, gentle nudge ---------- */
  React.useEffect(() => {
    if (prefersReducedMotion()) return;
    let disposed = false;
    let sleepAfter = rnd(
      themeMode === "dark" ? 9000 : 14000,
      themeMode === "dark" ? 15000 : 22000,
    );
    let nudgeAt = 0;

    const idleId = window.setInterval(() => {
      if (disposed || document.hidden) return;
      const now = Date.now();
      const elapsed = now - lastActivityRef.current;

      if (!sleepyRef.current) {
        if (!busyRef.current && elapsed > sleepAfter) {
          sleepyRef.current = true;
          if (moodTimer.current) window.clearTimeout(moodTimer.current);
          setMood("sleepy");
          nudgeAt =
            now +
            rnd(
              themeMode === "dark" ? 17000 : 23000,
              themeMode === "dark" ? 27000 : 35000,
            );
        }
        return;
      }

      // Dozing for a while — one quiet little word, then wake back up.
      if (now > nudgeAt && !messageRef.current && !stickyRef.current) {
        sleepyRef.current = false;
        const pool =
          themeMode === "dark"
            ? compact
              ? NUDGE_COMPACT_DARK
              : NUDGE_DESKTOP_DARK
            : compact
              ? NUDGE_COMPACT_LIGHT
              : NUDGE_DESKTOP_LIGHT;
        flash(sayVariant(`nudge:${themeMode}:${compact ? "c" : "d"}`, pool), 1900, "wow");
        sleepAfter = rnd(
          themeMode === "dark" ? 9000 : 14000,
          themeMode === "dark" ? 15000 : 22000,
        );
      }
    }, 1100);

    // Tiny spontaneous expressions when the visitor has simply gone quiet.
    const fidgetId = window.setInterval(() => {
      if (disposed || document.hidden || sleepyRef.current || busyRef.current) return;
      const elapsed = Date.now() - lastActivityRef.current;
      if (elapsed < 5200) return;
      const chance = themeMode === "dark" ? 0.2 : 0.26;
      if (Math.random() > chance) return;
      const pool: BotMood[] =
        themeMode === "dark" ? ["happy", "wow", "happy"] : ["wink", "happy", "wow", "happy"];
      setMoodBriefly(pick(pool), 850);
    }, 2300);

    return () => {
      disposed = true;
      window.clearInterval(idleId);
      window.clearInterval(fidgetId);
    };
  }, [compact, flash, prefersReducedMotion, sayVariant, setMoodBriefly, themeMode]);

  /* ---------- Photo sheet, project sheet and copy-email talk to it ---------- */
  React.useEffect(() => {
    const onBot = (event: Event) => {
      const detail = (event as CustomEvent<BotEventDetail>).detail ?? {};
      lastActivityRef.current = Date.now();
      if (detail.clear) {
        if (!detail.id || stickyRef.current?.id === detail.id) {
          stickyRef.current = null;
          setMessage(null);
          setMood("idle");
        }
        return;
      }
      if (!detail.message) return;
      sleepyRef.current = false;
      const shown = compact ? compactWord(detail.message) : detail.message;
      if (detail.sticky) {
        stickyRef.current = { id: detail.id ?? "sheet", message: shown };
        if (messageTimer.current) window.clearTimeout(messageTimer.current);
        setMessage(shown);
        setMoodBriefly(detail.id === "photo" ? "wow" : "happy", 1500);
        return;
      }
      flash(shown, 1800, pick(["happy", "wink", "happy"]) as BotMood);
    };
    window.addEventListener("mrps:bot", onBot);
    return () => window.removeEventListener("mrps:bot", onBot);
  }, [compact, flash, setMoodBriefly]);

  const handlePoke = () => {
    tapFeedback(6);
    if (stickyRef.current) stickyRef.current = null;
    sleepyRef.current = false;
    lastActivityRef.current = Date.now();
    const list = compact ? POKES_COMPACT : POKES_DESKTOP;
    let chosen = list[Math.floor(Math.random() * list.length)];
    for (let i = 0; i < 6 && chosen.text === lastPokeRef.current; i += 1) {
      chosen = list[Math.floor(Math.random() * list.length)];
    }
    lastPokeRef.current = chosen.text;
    flash(chosen.text, 1900, chosen.mood);
  };

  const ariaLabel = message
    ? `Robot friend says: ${message}. Tap to say hello again.`
    : sleepyRef.current
      ? "Robot friend is resting. Move or tap to wake it."
      : "Say hello to Mani's robot friend";

  return (
    <div className="mrps-bot-anchor">
      <button
        ref={botRef}
        type="button"
        className="mrps-bot"
        data-mood={mood === "idle" ? undefined : mood}
        data-say={message ? "true" : undefined}
        aria-label={ariaLabel}
        onClick={handlePoke}
      >
        <span className="mrps-bot__face" aria-hidden="true">
          <span className="mrps-bot__brows">
            <span className="mrps-bot__brow mrps-bot__brow--left" />
            <span className="mrps-bot__brow mrps-bot__brow--right" />
          </span>
          <span className="mrps-bot__eyes">
            <span className="mrps-bot__eye">
              <span className="mrps-bot__eye-shape">
                <span className="mrps-bot__pupil" />
              </span>
            </span>
            <span className="mrps-bot__eye">
              <span className="mrps-bot__eye-shape">
                <span className="mrps-bot__pupil" />
              </span>
            </span>
          </span>
          <span className="mrps-bot__mouth" />
          <span className="mrps-bot__cheek mrps-bot__cheek--left" />
          <span className="mrps-bot__cheek mrps-bot__cheek--right" />
        </span>
        <span className="mrps-bot__say" aria-hidden="true">
          {message ?? ""}
        </span>
      </button>
    </div>
  );
}
