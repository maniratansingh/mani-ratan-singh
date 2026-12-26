"use client";

import * as React from "react";
import { Card, Heading, Text } from "@adit_firdaus/may-ui";
import { galleryPhotos, gallerySrcSet } from "@/config/gallery";
import { PhotoLightbox } from "@/components/gallery/PhotoLightbox";
import { Reveal } from "@/components/motion/Reveal";
import { tapFeedback } from "@/lib/haptics";

export function GallerySection() {
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null);
  const isOpenRef = React.useRef(false);

  React.useEffect(() => {
    isOpenRef.current = activeIndex !== null;
  }, [activeIndex]);

  // Deep link: /gallery?photo=transit opens that photo straight away.
  React.useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("photo");
    if (!requested) return;
    const index = galleryPhotos.findIndex((photo) => photo.id === requested);
    if (index >= 0) setActiveIndex(index);
  }, []);

  const closePhoto = React.useCallback((fromPopState = false) => {
    setActiveIndex(null);
    if (!fromPopState && typeof window !== "undefined" && window.history.state?.galleryPhoto) {
      window.history.back();
    }
  }, []);

  const openPhoto = React.useCallback((index: number) => {
    const photo = galleryPhotos[index];
    if (!photo) return;
    setActiveIndex(index);
    if (
      typeof window !== "undefined" &&
      !new URLSearchParams(window.location.search).get("photo")
    ) {
      window.history.pushState({ galleryPhoto: photo.id }, "");
    }
  }, []);

  const changeIndex = React.useCallback((nextIndex: number) => {
    const photo = galleryPhotos[nextIndex];
    setActiveIndex(nextIndex);
    if (photo && typeof window !== "undefined" && window.history.state?.galleryPhoto) {
      window.history.replaceState({ galleryPhoto: photo.id }, "");
    }
  }, []);

  // Browser Back closes the lightbox instead of leaving the page.
  React.useEffect(() => {
    const handlePopState = () => {
      if (isOpenRef.current) setActiveIndex(null);
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  return (
    <section className="mrps-page">
      <div className="mrps-container">
        <div className="mrps-page-head">
          <div className="mrps-page-head__title">
            <Heading level={1} className="mrps-page-title">
              Photos
            </Heading>
            <Text variant="body" tone="secondary" className="mrps-lead">
              A small collection of photographs I have taken, mostly at night. Tap a photo
              to see it bigger.
            </Text>
          </div>
        </div>

        <div className="mrps-photo-grid">
          {galleryPhotos.map((photo, index) => (
            <Reveal key={photo.id} delay={(index % 3) * 70}>
              <figure className="mrps-photo">
              <Card asChild padding="none" className="mrps-photo-card">
                <button
                  type="button"
                  onClick={() => {
                    tapFeedback(6);
                    openPhoto(index);
                  }}
                  aria-label={`Open photo: ${photo.title}`}
                >
                  <img
                    className="mrps-photo-card__img"
                    src={photo.src}
                    srcSet={gallerySrcSet(photo.src)}
                    sizes="(max-width: 479px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    width={photo.width}
                    height={photo.height}
                    alt={photo.alt}
                    loading={index < 3 ? "eager" : "lazy"}
                    decoding="async"
                  />
                </button>
              </Card>

              <figcaption className="mrps-photo__caption">
                <Heading level={2} size="headline">
                  {photo.title}
                </Heading>
                <Text variant="footnote" tone="secondary">
                  {photo.location} · {photo.year}
                </Text>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <PhotoLightbox
          photos={galleryPhotos}
          index={activeIndex}
          onClose={closePhoto}
          onIndexChange={changeIndex}
        />
      </div>
    </section>
  );
}
