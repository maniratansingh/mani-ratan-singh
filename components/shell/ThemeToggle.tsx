"use client";

import * as React from "react";
import { flushSync } from "react-dom";
import { IconButton } from "@adit_firdaus/may-ui";
import { IoMoonOutline, IoSunnyOutline } from "react-icons/io5";
import { useThemeMode } from "@/components/providers/AppProviders";
import { tapFeedback } from "@/lib/haptics";

/**
 * One round pill with just the moon (light mode) or sun (dark mode) — the icon
 * shows what tapping will switch to. No words, so the header robot gets the
 * breathing room; the action is still named for screen readers via aria-label.
 * Where the View Transitions API exists, the new theme opens as a soft circular
 * reveal from the button itself, like switching the lights in a room.
 */
export function ThemeToggle() {
  const { mode, toggleMode } = useThemeMode();
  const next = mode === "dark" ? "light" : "dark";
  const label = `Switch to ${next} mode`;

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    tapFeedback(8);

    const reduce =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const doc = document as Document & {
      startViewTransition?: (callback: () => void) => { ready: Promise<void> };
    };

    if (reduce || typeof doc.startViewTransition !== "function") {
      toggleMode();
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX || rect.left + rect.width / 2;
    const y = event.clientY || rect.top + rect.height / 2;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    try {
      const transition = doc.startViewTransition(() => {
        flushSync(() => toggleMode());
      });
      transition.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${radius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 560,
              easing: "cubic-bezier(0.32, 0.72, 0, 1)",
              pseudoElement: "::view-transition-new(root)",
            },
          );
        })
        .catch(() => {
          // The theme has already changed; only the reveal animation failed.
        });
    } catch {
      toggleMode();
    }
  };

  return (
    <IconButton
      variant="gray"
      size="md"
      round
      onClick={handleClick}
      aria-label={label}
      title={label}
      className="mrps-theme-toggle"
    >
      {mode === "dark" ? <IoSunnyOutline aria-hidden /> : <IoMoonOutline aria-hidden />}
    </IconButton>
  );
}
