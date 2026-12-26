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
 *
 * Robust by design: an IntersectionObserver handles normal scrolling, and a
 * light rAF-throttled scroll/resize check guarantees that nothing can ever
 * stay hidden — even after a fast fling, scrollbar drag or instant jump that
 * skips past the element between frames.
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

    const threshold = () => window.innerHeight * 0.96;

    // Anything already on screen simply stays put — the hero has its own entrance.
    if (node.getBoundingClientRect().top <= threshold()) return;

    setState("hidden");

    let done = false;
    let frame = 0;

    const cleanup = () => {
      observer?.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };

    const reveal = () => {
      if (done) return;
      if (node.getBoundingClientRect().top <= threshold()) {
        done = true;
        setState("shown");
        cleanup();
      }
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        reveal();
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) reveal();
      },
      { threshold: 0.01, rootMargin: "0px 0px -4% 0px" },
    );
    observer.observe(node);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return cleanup;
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
