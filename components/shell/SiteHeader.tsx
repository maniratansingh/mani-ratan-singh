"use client";

import * as React from "react";
import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { Avatar, Text } from "@adit_firdaus/may-ui";
import { siteConfig } from "@/config/site";
import { ThemeToggle } from "@/components/shell/ThemeToggle";
import { BotBuddy } from "@/components/shell/BotBuddy";

export function SiteHeader() {
  const pathname = usePathname() ?? "/";
  const current = pathname.replace(/\.html$/, "").replace(/\/+$/, "") || "/";
  const [scrolled, setScrolled] = React.useState(false);
  const innerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 10);
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      innerRef.current?.style.setProperty("--mrps-progress", progress.toFixed(4));
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [current]);

  return (
    <header className="mrps-header" data-scrolled={scrolled ? "true" : undefined}>
      <div className="mrps-header__inner" ref={innerRef}>
        <NextLink href="/" className="mrps-brand" aria-label="Mani Ratan Singh — Home">
          <Avatar src="/author-128.webp" name="Mani Ratan Singh" alt="" size="sm" />
          <span className="mrps-brand__text">
            <Text as="span" variant="subheadline" weight="semibold">
              <span className="mrps-brand__first">Mani Ratan</span>{" "}
              <span className="mrps-brand__last">Singh</span>
            </Text>
          </span>
        </NextLink>

        <nav className="mrps-nav" aria-label="Main">
          {siteConfig.navItems.map((item) => {
            const active = current === item.href || current.startsWith(`${item.href}/`);
            return (
              <NextLink
                key={item.href}
                href={item.href}
                className="mrps-nav__link"
                data-active={active ? "true" : undefined}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </NextLink>
            );
          })}
        </nav>

        <div className="mrps-header__actions">
          <BotBuddy />
          <ThemeToggle />
        </div>

        <span className="mrps-header__progress" aria-hidden="true" />
      </div>
    </header>
  );
}
