import type { Metadata, Viewport } from "next";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { projects } from "@/config/projects";
import { AppProviders } from "@/components/providers/AppProviders";
import { SiteRoot } from "@/components/providers/SiteRoot";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  // One theme-color meta, kept in sync with the site's own Light/Dark choice
  // by the inline boot script below and AppProviders. This is what lets
  // Safari's Liquid Glass toolbar and Chrome's address bar follow the site
  // theme instead of staying on the OS preference.
  themeColor: "#f5f5f7",
};

// Runs before first paint: resolves the visitor's saved Light/Dark choice (or
// the OS preference on a first visit), then paints <html>, color-scheme and
// the browser toolbar's theme-color to match straight away — no flash, and the
// browser chrome follows the site the moment it loads.
const themeBootScript = `(function(){try{var s=null;try{s=localStorage.getItem("mrps.theme")}catch(e){}var m=(s==="dark"||s==="light")?s:(window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");var r=document.documentElement;r.setAttribute("data-mrps-theme",m);r.style.colorScheme=m;function paint(create){var c=m==="dark"?"#000000":"#f5f5f7";var l=document.querySelectorAll('meta[name="theme-color"]');if(!l.length&&create){var t=document.createElement("meta");t.setAttribute("name","theme-color");document.head.appendChild(t);l=[t]}for(var i=0;i<l.length;i++){l[i].removeAttribute("media");l[i].setAttribute("content",c)}}paint(false);document.addEventListener("DOMContentLoaded",function(){paint(true)});window.addEventListener("load",function(){paint(true)})}catch(e){}})();`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  applicationName: "Mani Ratan Singh",
  appleWebApp: {
    capable: true,
    title: "Mani Ratan Singh",
    statusBarStyle: "default",
  },
  title: {
    default: "Mani Ratan Singh",
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  alternates: {
    canonical: "/",
  },
  keywords: [
    "Mani Ratan Singh",
    "MRPS",
    "Ayodhya",
    "Personal website",
    "Photography",
    "Projects",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Mani Ratan Singh — Systems Builder, Creative Technologist & Photographer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    creator: "@maniratansingh",
    images: ["/og.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteConfig.url}/#person`,
        name: siteConfig.name,
        alternateName: ["Mani Ratan Singh", "MRPS", "maniratanpratapsingh"],
        url: siteConfig.url,
        image: `${siteConfig.url}/author-640.webp`,
        email: "email@mrps.in",
        jobTitle: "Curious builder and photographer",
        description: siteConfig.description,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Ayodhya",
          addressRegion: "Uttar Pradesh",
          addressCountry: "IN",
        },
        sameAs: [
          siteConfig.links.techLab,
          siteConfig.links.instagram,
          siteConfig.links.github,
        ],
        knowsAbout: [
          "Exploring ideas",
          "AI coding tools",
          "Computers and small gadgets",
          "Photography",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: siteConfig.title,
        description: siteConfig.description,
        publisher: { "@id": `${siteConfig.url}/#person` },
      },
      {
        "@type": "ItemList",
        "@id": `${siteConfig.url}/#projects`,
        name: "Selected Works & Systems by Mani Ratan Singh",
        itemListElement: projects.map((p, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          item: {
            "@type": "SoftwareSourceCode",
            name: p.title,
            description: p.description,
            programmingLanguage: p.technologies,
            codeRepository: p.github,
            url: p.link || siteConfig.url,
          },
        })),
      },
    ],
  };

  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <AppProviders>
          <SiteRoot>{children}</SiteRoot>
        </AppProviders>
      </body>
    </html>
  );
}
