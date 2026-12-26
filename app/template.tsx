import * as React from "react";

/** Soft cross-page fade so route changes settle instead of snapping. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="mrps-page-transition">{children}</div>;
}
