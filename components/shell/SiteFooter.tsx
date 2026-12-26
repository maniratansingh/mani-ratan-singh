import NextLink from "next/link";
import { Text } from "@adit_firdaus/may-ui";

const LINKS = [
  { href: "/work", label: "Work" },
  { href: "/gallery", label: "Photos" },
  { href: "/about", label: "About" },
  { href: "/connect", label: "Contact" },
];

export function SiteFooter() {
  return (
    <footer className="mrps-footer">
      <div className="mrps-footer__inner">
        <Text variant="footnote" tone="secondary">
          © 2026 Mani Ratan Singh · Ayodhya, India
        </Text>
        <nav className="mrps-footer__links" aria-label="Footer">
          {LINKS.map((link) => (
            <NextLink key={link.href} href={link.href}>
              {link.label}
            </NextLink>
          ))}
        </nav>
      </div>
    </footer>
  );
}
