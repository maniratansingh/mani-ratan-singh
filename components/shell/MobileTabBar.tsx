"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { TabBar, type TabBarItem } from "@adit_firdaus/may-ui/mobile";
import {
  IoHome,
  IoHomeOutline,
  IoImages,
  IoImagesOutline,
  IoLayers,
  IoLayersOutline,
  IoLockClosed,
  IoLockClosedOutline,
} from "react-icons/io5";
import { tapFeedback } from "@/lib/haptics";

const ITEMS: TabBarItem[] = [
  { value: "home", label: "Home", href: "/", icon: <IoHomeOutline aria-hidden />, activeIcon: <IoHome aria-hidden /> },
  { value: "work", label: "Work", href: "/work", icon: <IoLayersOutline aria-hidden />, activeIcon: <IoLayers aria-hidden /> },
  { value: "photos", label: "Photos", href: "/gallery", icon: <IoImagesOutline aria-hidden />, activeIcon: <IoImages aria-hidden /> },
  { value: "vault", label: "Vault", href: "/vault", icon: <IoLockClosedOutline aria-hidden />, activeIcon: <IoLockClosed aria-hidden /> },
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
