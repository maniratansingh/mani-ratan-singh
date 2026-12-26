"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { TabBar, type TabBarItem } from "@adit_firdaus/may-ui/mobile";
import { tapFeedback } from "@/lib/haptics";

/**
 * Four hand-drawn icons on one 24px grid, one stroke weight (1.8, round caps)
 * and the same optical box (~17–18 units), used identically in both states.
 * The mixed outline/filled Ionicon set made the tabs look uneven; these read
 * as one family, with the active tab carried by the sliding pill, ink colour
 * and label weight instead of a different shape.
 */
function TabGlyph({ children }: { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

const HOME_ICON = (
  <TabGlyph>
    <path d="M3.4 10.35 12 3.4l8.6 6.95V19.2a1.9 1.9 0 0 1-1.9 1.9H5.3a1.9 1.9 0 0 1-1.9-1.9z" />
    <path d="M9.45 21.1v-5.55a1.3 1.3 0 0 1 1.3-1.3h2.5a1.3 1.3 0 0 1 1.3 1.3v5.55" />
  </TabGlyph>
);

const WORK_ICON = (
  <TabGlyph>
    <rect x="3.4" y="7.3" width="17.2" height="13.55" rx="3.2" />
    <path d="M8.6 7.3V6a2.3 2.3 0 0 1 2.3-2.3h2.2A2.3 2.3 0 0 1 15.4 6v1.3" />
    <path d="M3.4 12.65h17.2" />
  </TabGlyph>
);

const PHOTOS_ICON = (
  <TabGlyph>
    <rect x="3.2" y="4.35" width="17.6" height="15.3" rx="3.5" />
    <circle cx="8.7" cy="9.35" r="1.4" fill="currentColor" stroke="none" />
    <path d="M3.8 16.95l4.4-4.05a1.55 1.55 0 0 1 2.08 0l3 2.8 2.2-2.05a1.55 1.55 0 0 1 2.08 0l2.64 2.45" />
  </TabGlyph>
);

const VAULT_ICON = (
  <TabGlyph>
    <rect x="3.9" y="10.45" width="16.2" height="10.4" rx="3.1" />
    <path d="M7.8 10.45V7.65a4.2 4.2 0 0 1 8.4 0v2.8" />
    <circle cx="12" cy="15.1" r="1.3" fill="currentColor" stroke="none" />
    <path d="M12 15.95v1.55" />
  </TabGlyph>
);

const ITEMS: TabBarItem[] = [
  { value: "home", label: "Home", href: "/", icon: HOME_ICON },
  { value: "work", label: "Work", href: "/work", icon: WORK_ICON },
  { value: "photos", label: "Photos", href: "/gallery", icon: PHOTOS_ICON },
  { value: "vault", label: "Vault", href: "/vault", icon: VAULT_ICON },
];

/**
 * Floating Liquid Glass tab bar. Like iOS 26, it gently folds to icons while
 * you scroll down (so content gets the stage) and expands the moment you
 * scroll back up. May UI's sliding thumb re-measures as the capsule resizes.
 */
export function MobileTabBar() {
  const pathname = usePathname() ?? "/";
  const current = pathname.replace(/\.html$/, "").replace(/\/+$/, "") || "/";
  const [compact, setCompact] = React.useState(false);

  React.useEffect(() => {
    const reduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let lastY = window.scrollY;
    let ticking = false;

    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const delta = y - lastY;
      if (y < 72) {
        setCompact(false);
      } else if (delta > 8) {
        setCompact(true);
      } else if (delta < -8) {
        setCompact(false);
      }
      lastY = y;
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    setCompact(false);
  }, [current]);

  // iOS habit: tapping the tab you're already on returns to the top of the page.
  React.useEffect(() => {
    const onTabClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const item = target?.closest<HTMLAnchorElement>('a[aria-current="page"]');
      if (!item) return;
      const reduced =
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    };
    document.addEventListener("click", onTabClick);
    return () => document.removeEventListener("click", onTabClick);
  }, []);

  const active =
    ITEMS.find((item) =>
      item.value === "home" ? current === "/" : current === String(item.href),
    )?.value ?? "none";

  return (
    <div
      className="mrps-tabbar"
      data-compact={compact ? "true" : undefined}
      onClickCapture={(event) => {
        const target = event.target as HTMLElement | null;
        if (target?.closest("a, button")) tapFeedback(6);
      }}
    >
      <TabBar items={ITEMS} value={active} aria-label="Main" />
    </div>
  );
}
