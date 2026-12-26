"use client";

import * as React from "react";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  /** Milliseconds to wait after entering the viewport — use for small staggers. */
  delay?: number;
}

/**
 * Subtle scroll-in using May UI's spring curve. Content is fully visible
 * without JavaScript and for readers who prefer reduced motion; the hidden
 * starting state is only applied in the browser, and only to things that
 * begin below the fold.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [state, setState] = React.useState<"hidden" | "shown" | null>(null);

  React.useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || typeof IntersectionObserver === "undefined") return;

    // Anything already on screen simply stays put — the hero has its own entrance.
    if (node.getBoundingClientRect().top <= window.innerHeight * 0.96) return;

    setState("hidden");

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setState("shown");
          observer.disconnect();
        }
      },
      { threshold: 0.06, rootMargin: "0px 0px -6% 0px" },
    );
    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  const style = delay
    ? ({ "--mrps-reveal-delay": `${delay}ms` } as React.CSSProperties)
    : undefined;

  return (
    <div
      ref={ref}
      className={className ? `mrps-reveal ${className}` : "mrps-reveal"}
      data-reveal={state ?? undefined}
      style={style}
    >
      {children}
    </div>
  );
}
