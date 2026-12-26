"use client";

import * as React from "react";

/**
 * Subtle visionOS-style tilt + specular glare that follows a mouse pointer.
 * Touch devices and reduced-motion readers get the plain, static frame.
 */
export function LiquidFrame({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const frame = React.useRef<number | null>(null);

  const handleMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el) return;
    if (
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    if (frame.current) cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      el.style.setProperty("--mrps-rx", `${((0.5 - py) * 2.4).toFixed(2)}deg`);
      el.style.setProperty("--mrps-ry", `${((px - 0.5) * 2.4).toFixed(2)}deg`);
      el.style.setProperty("--mrps-mx", `${(px * 100).toFixed(1)}%`);
      el.style.setProperty("--mrps-my", `${(py * 100).toFixed(1)}%`);
      el.style.setProperty("--mrps-glare", "1");
    });
  };

  const handleLeave = () => {
    const el = ref.current;
    if (!el) return;
    if (frame.current) cancelAnimationFrame(frame.current);
    el.style.setProperty("--mrps-rx", "0deg");
    el.style.setProperty("--mrps-ry", "0deg");
    el.style.setProperty("--mrps-glare", "0");
  };

  return (
    <div
      ref={ref}
      className={className ? `mrps-liquid-frame ${className}` : "mrps-liquid-frame"}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      {children}
    </div>
  );
}
