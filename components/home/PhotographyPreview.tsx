"use client";

import * as React from "react";
import NextLink from "next/link";
import { Button, Card, Heading, Text } from "@adit_firdaus/may-ui";
import { IoArrowForward } from "react-icons/io5";
import { featuredPhotos, gallerySrcSet } from "@/config/gallery";
import { PhotoLightbox } from "@/components/gallery/PhotoLightbox";
import { Reveal } from "@/components/motion/Reveal";
import { tapFeedback } from "@/lib/haptics";

/** Three more photos below the hero plate. */
export function PhotographyPreview() {
  const photos = React.useMemo(() => featuredPhotos.slice(1), []);
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null);

  return (
    <section className="mrps-section" data-bot="photos">
      <div className="mrps-container">
        <div className="mrps-section-head mrps-section-head--split">
          <div>
            <Heading level={2} className="mrps-section-title">
              Photos
            </Heading>
            <Text
              variant="body"
              tone="secondary"
              className="mrps-lead"
              style={{ marginTop: "var(--may-space-2)" }}
            >
              Mostly night skies, long exposures, and quiet places. Tap a photo to see it bigger.
            </Text>
          </div>
          <div className="mrps-section-head__actions">
            <Button
              asChild
              variant="plain"
              pill
              trailingIcon={<IoArrowForward aria-hidden />}
            >
              <NextLink href="/gallery">See all photos</NextLink>
            </Button>
          </div>
        </div>

        <Reveal>
          <div className="mrps-photo-grid">
            {photos.map((photo, index) => (
              <figure key={photo.id} className="mrps-photo">
                <Card asChild padding="none" className="mrps-photo-card">
                  <button
                    type="button"
                    onClick={() => {
                      tapFeedback(6);
                      setActiveIndex(index);
                    }}
                    aria-label={`Open photo: ${photo.title}`}
                  >
                    <img
                      className="mrps-photo-card__img"
                      src={photo.src}
                      srcSet={gallerySrcSet(photo.src)}
                      sizes="(max-width: 820px) 100vw, 360px"
                      width={photo.width}
                      height={photo.height}
                      alt={photo.alt}
                      loading="lazy"
                      decoding="async"
                    />
                  </button>
                </Card>

                <figcaption className="mrps-photo__caption">
                  <Heading level={3} size="headline">
                    {photo.title}
                  </Heading>
                  <Text variant="footnote" tone="secondary">
                    {photo.location} · {photo.year}
                  </Text>
                </figcaption>
              </figure>
            ))}
          </div>
        </Reveal>

        <PhotoLightbox
          photos={photos}
          index={activeIndex}
          onClose={() => setActiveIndex(null)}
          onIndexChange={setActiveIndex}
        />
      </div>
    </section>
  );
}
