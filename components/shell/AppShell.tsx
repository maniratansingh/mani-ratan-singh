"use client";

import * as React from "react";
import { SiteHeader } from "@/components/shell/SiteHeader";
import { SiteFooter } from "@/components/shell/SiteFooter";
import { MobileTabBar } from "@/components/shell/MobileTabBar";
import { SiteSearch } from "@/components/shell/SiteSearch";

export function AppShell({ children }: { children: React.ReactNode }) {
  const [searchOpen, setSearchOpen] = React.useState(false);

  return (
    <>
      <a className="mrps-skip" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" className="mrps-main">
        {children}
      </main>
      <SiteFooter />
      <MobileTabBar />
      {/* Hidden power feature: opens with ⌘K / Ctrl-K, no visible button. */}
      <SiteSearch open={searchOpen} onOpenChange={setSearchOpen} />
    </>
  );
}
