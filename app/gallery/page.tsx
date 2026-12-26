import type { Metadata } from "next";
import { GallerySection } from "@/components/gallery/GallerySection";
import {
  galleryCategories,
  galleryPhotos,
  galleryTotal,
  photoLargestSrc,
} from "@/config/gallery";
import { siteConfig } from "@/config/site";

const description = `Photographs by Mani Ratan Singh — ${galleryTotal} frames in ${galleryCategories.length} collections: astrophotography and night skies, light painting and long exposures, architecture and heritage, macro and nature, water and high-speed drops, street and documentary, landscapes and sunsets, plus abstract and still life.`;

export const metadata: Metadata = {
  title: "Photos",
  description,
  alternates: { canonical: "/gallery" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/gallery",
    title: "Photos | Mani Ratan Singh",
    description,
    siteName: siteConfig.name,
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Mani Ratan Singh — photographic gallery",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Photos | Mani Ratan Singh",
    description,
    creator: "@maniratansingh",
    images: ["/og.jpg"],
  },
};

export default function GalleryPage() {
  const galleryJsonLd = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: "Gallery — Mani Ratan Singh",
    description,
    url: `${siteConfig.url}/gallery`,
    image: galleryPhotos.map((photo) => `${siteConfig.url}${photoLargestSrc(photo)}`),
    author: {
      "@type": "Person",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(galleryJsonLd) }}
      />
      <GallerySection />
    </>
  );
}
