"use client";

import * as React from "react";
import { IoChevronDownOutline } from "react-icons/io5";

/** Small mobile-only cue that bobbles under the hero buttons and fades after the first scroll. */
export function ScrollHint() {
  const [hidden, setHidden] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setHidden(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="mrps-scroll-hint" data-hidden={hidden ? "true" : undefined} aria-hidden="true">
      <span>Scroll</span>
      <IoChevronDownOutline />
    </div>
  );
}
