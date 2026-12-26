"use client";

import * as React from "react";
import { Card, Heading, Text } from "@adit_firdaus/may-ui";
import {
  galleryCategories,
  galleryPhotos,
  galleryTotal,
  photosByCategory,
  type GalleryPhoto,
} from "@/config/gallery";
import { PhotoPicture } from "@/components/gallery/PhotoPicture";
import { PhotoLightbox } from "@/components/gallery/PhotoLightbox";
import { tapFeedback } from "@/lib/haptics";

type Filter = "all" | string;

interface LightboxState {
  /** Position in the flat 136-photo library (0-based). */
  index: number;
}

/**
 * The photographic library: 136 real photos, grouped into eight collections.
 * Filter chips only narrow the grid (horizontal scroll on phones). Once any
 * photo is opened, the lightbox is always the whole library: Previous / Next,
 * arrow keys and swipes walk all 136 photos in collection order from wherever
 * you entered — crossing from one collection into the next — and wrap from 136
 * back to 1, regardless of which chip is active. Each photo is a responsive
 * AVIF-only <img> with srcset/sizes that loads lazily.
 *
 * Cards are never hidden behind scroll-reveal animations: with 136 photos a
 * fling or jump can skip past an IntersectionObserver frame and leave a card
 * stuck at opacity 0, so every card is always visible and only the images
 * themselves are lazy-loaded. (Reveal stays on the small editorial sections.)
 */
export function GallerySection() {
  const [filter, setFilter] = React.useState<Filter>("all");
  const [lightbox, setLightbox] = React.useState<LightboxState | null>(null);
  const isOpenRef = React.useRef(false);

  React.useEffect(() => {
    isOpenRef.current = lightbox !== null;
  }, [lightbox]);

  // Deep link: /gallery?photo=<id> opens that photo at its place in the whole
  // library, so Previous/Next walk all 136 from there.
  React.useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("photo");
    if (!requested) return;
    const index = galleryPhotos.findIndex((item) => item.id === requested);
    if (index >= 0) setLightbox({ index });
  }, []);

  const closePhoto = React.useCallback((fromPopState = false) => {
    setLightbox(null);
    if (!fromPopState && typeof window !== "undefined" && window.history.state?.galleryPhoto) {
      window.history.back();
    }
  }, []);

  const openPhoto = React.useCallback((photo: GalleryPhoto) => {
    tapFeedback(6);
    // Always the full library: the clicked photo's position in 1 … 136 is the
    // starting point, and Next/Previous keep walking across collections.
    setLightbox({ index: galleryPhotos.findIndex((item) => item.id === photo.id) });
    if (
      typeof window !== "undefined" &&
      !new URLSearchParams(window.location.search).get("photo")
    ) {
      window.history.pushState({ galleryPhoto: photo.id }, "");
    }
  }, []);

  const changeIndex = React.useCallback((nextIndex: number) => {
    setLightbox((current) => {
      if (!current) return current;
      const photo = galleryPhotos[nextIndex];
      if (photo && typeof window !== "undefined" && window.history.state?.galleryPhoto) {
        window.history.replaceState({ galleryPhoto: photo.id }, "");
      }
      return { ...current, index: nextIndex };
    });
  }, []);

  // Browser Back closes the lightbox instead of leaving the page.
  React.useEffect(() => {
    const handlePopState = () => {
      if (isOpenRef.current) setLightbox(null);
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const chooseFilter = (next: Filter) => {
    tapFeedback(6);
    setFilter(next);
  };

  const visibleCategories =
    filter === "all"
      ? galleryCategories
      : galleryCategories.filter((category) => category.id === filter);

  return (
    <section className="mrps-page">
      <div className="mrps-container">
        <div className="mrps-page-head">
          <div className="mrps-page-head__title">
            <Heading level={1} className="mrps-page-title">
              Photos
            </Heading>
            <Text variant="body" tone="secondary" className="mrps-lead">
              Every photograph here is one I have taken — {galleryTotal} frames in{" "}
              {galleryCategories.length} collections. Pick a collection, or tap any photo to
              see it bigger.
            </Text>
          </div>
        </div>

        <div className="mrps-gallery-toolbar">
          <div
            className="mrps-gallery-filters"
            role="group"
            aria-label="Filter photographs by collection"
          >
            <button
              type="button"
              className="mrps-filter-chip"
              aria-pressed={filter === "all"}
              onClick={() => chooseFilter("all")}
            >
              All
              <span className="mrps-filter-chip__count">{galleryTotal}</span>
            </button>
            {galleryCategories.map((category) => (
              <button
                key={category.id}
                type="button"
                className="mrps-filter-chip"
                aria-pressed={filter === category.id}
                onClick={() => chooseFilter(category.id)}
              >
                {category.chip}
                <span className="mrps-filter-chip__count">
                  {photosByCategory[category.id]?.length ?? 0}
                </span>
              </button>
            ))}
          </div>
          <Text
            variant="footnote"
            tone="tertiary"
            as="p"
            className="mrps-gallery-status"
            aria-live="polite"
          >
            {filter === "all"
              ? `Showing all ${galleryTotal} photographs, grouped by collection.`
              : `${visibleCategories[0]?.label ?? ""} — ${
                  photosByCategory[filter]?.length ?? 0
                } photographs.`}
          </Text>
        </div>

        {visibleCategories.map((category) => {
          const list = photosByCategory[category.id] ?? [];
          return (
            <section
              key={category.id}
              className="mrps-gallery-collection"
              aria-label={`${category.label} — ${list.length} photographs`}
            >
              <div className="mrps-collection-head">
                <Heading level={2} className="mrps-collection-title">
                  {category.label}
                </Heading>
                <Text
                  variant="footnote"
                  tone="tertiary"
                  weight="semibold"
                  as="span"
                  className="mrps-collection-count"
                >
                  {list.length} {list.length === 1 ? "photo" : "photos"}
                </Text>
              </div>

              <div className="mrps-photo-grid">
                {list.map((photo) => (
                  <figure key={photo.id} className="mrps-photo">
                    <Card asChild padding="none" className="mrps-photo-card">
                      <button
                        type="button"
                        onClick={() => openPhoto(photo)}
                        aria-label={`Open photo: ${photo.title}`}
                      >
                        <PhotoPicture
                          photo={photo}
                          sizes="(max-width: 479px) 100vw, (max-width: 1023px) 50vw, 33vw"
                          imgClassName="mrps-photo-card__img"
                        />
                      </button>
                    </Card>

                    <figcaption className="mrps-photo__caption">
                      <Heading level={3} size="headline">
                        {photo.title}
                      </Heading>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>
          );
        })}

        <PhotoLightbox
          photos={galleryPhotos}
          index={lightbox ? lightbox.index : null}
          onClose={closePhoto}
          onIndexChange={changeIndex}
        />
      </div>
    </section>
  );
}
