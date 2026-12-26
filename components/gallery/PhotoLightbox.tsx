"use client";

import * as React from "react";
import { gallerySrcSet, type GalleryPhoto } from "@/config/gallery";
import {
  Button,
  DescriptionItem,
  Descriptions,
  Sheet,
  Tag,
  Text,
  toast,
} from "@adit_firdaus/may-ui";
import {
  IoCheckmark,
  IoChevronBack,
  IoChevronForward,
  IoCloseOutline,
  IoContractOutline,
  IoExpandOutline,
  IoShareOutline,
} from "react-icons/io5";
import { copyText } from "@/lib/clipboard";
import { tapFeedback } from "@/lib/haptics";

interface PhotoLightboxProps {
  photos: GalleryPhoto[];
  index: number | null;
  onClose: () => void;
  onIndexChange: (index: number) => void;
}

const ZOOM_SCALE = 2.2;

/**
 * Adaptive May UI Sheet: a bottom sheet with a drag grabber on phones, a
 * centred dialog on desktop. Arrow keys and swipes move between photos;
 * double-tap (or double-click) zooms into the tapped spot; Share copies a
 * direct link. Escape, scroll lock, focus handover and `inert` come from May UI.
 */
export function PhotoLightbox({ photos, index, onClose, onIndexChange }: PhotoLightboxProps) {
  const photo = index === null ? null : photos[index] ?? null;
  const open = photo !== null;

  const [zoom, setZoom] = React.useState<{ x: number; y: number } | null>(null);
  const [shared, setShared] = React.useState(false);
  const stageRef = React.useRef<HTMLDivElement>(null);
  const shareTimer = React.useRef<number | null>(null);

  // A new photo always starts unzoomed and unshared.
  React.useEffect(() => {
    setZoom(null);
    setShared(false);
    if (shareTimer.current) window.clearTimeout(shareTimer.current);
  }, [index]);

  React.useEffect(() => {
    return () => {
      if (shareTimer.current) window.clearTimeout(shareTimer.current);
    };
  }, []);

  const step = React.useCallback(
    (delta: number) => {
      if (index === null || photos.length === 0) return;
      onIndexChange((index + delta + photos.length) % photos.length);
    },
    [index, onIndexChange, photos.length],
  );

  React.useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        step(1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        step(-1);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, step]);

  // Let the header robot narrate which photo is open ("Photo 2 of 4").
  React.useEffect(() => {
    if (!photo) return;
    window.dispatchEvent(
      new CustomEvent("mrps:bot", {
        detail: {
          id: "photo",
          sticky: true,
          message: `Photo ${(index ?? 0) + 1} of ${photos.length}`,
        },
      }),
    );
    return () => {
      window.dispatchEvent(new CustomEvent("mrps:bot", { detail: { id: "photo", clear: true } }));
    };
  }, [photo, index, photos.length]);

  /* ---------- zoom: double-tap / double-click around the tapped spot ---------- */

  const toggleZoomAt = React.useCallback((clientX: number, clientY: number) => {
    tapFeedback(6);
    setZoom((wasZoomed) => {
      if (wasZoomed) return null;
      const rect = stageRef.current?.getBoundingClientRect();
      if (!rect || rect.width === 0 || rect.height === 0) return { x: 50, y: 50 };
      const x = Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100));
      const y = Math.min(100, Math.max(0, ((clientY - rect.top) / rect.height) * 100));
      return { x, y };
    });
  }, []);

  const toggleZoomCenter = React.useCallback(() => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    if (zoom) {
      tapFeedback(6);
      setZoom(null);
    } else {
      toggleZoomAt(rect.left + rect.width / 2, rect.top + rect.height / 2);
    }
  }, [toggleZoomAt, zoom]);

  const touchStart = React.useRef<{ x: number; y: number } | null>(null);
  const lastTap = React.useRef<{ time: number; x: number; y: number } | null>(null);
  const touchZoomAt = React.useRef(0);

  const handleDoubleClick = (event: React.MouseEvent) => {
    if (Date.now() - touchZoomAt.current < 700) return;
    if ((event.target as HTMLElement).closest("button")) return;
    toggleZoomAt(event.clientX, event.clientY);
  };

  const handleTouchStart = (event: React.TouchEvent) => {
    const touch = event.touches[0];
    touchStart.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event: React.TouchEvent) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;
    const touch = event.changedTouches[0];
    const deltaX = touch.clientX - start.x;
    const deltaY = touch.clientY - start.y;

    // Horizontal swipe moves between photos (paused while zoomed in).
    if (Math.abs(deltaX) > 50 && Math.abs(deltaX) > Math.abs(deltaY)) {
      lastTap.current = null;
      if (!zoom && photos.length > 1) {
        tapFeedback(5);
        step(deltaX < 0 ? 1 : -1);
      }
      return;
    }

    // Anything that moved a lot is a drag, not a tap.
    if (Math.abs(deltaX) > 12 || Math.abs(deltaY) > 12) {
      lastTap.current = null;
      return;
    }

    const now = Date.now();
    const previous = lastTap.current;
    const isDoubleTap =
      previous !== null &&
      now - previous.time < 320 &&
      Math.hypot(touch.clientX - previous.x, touch.clientY - previous.y) < 36;

    if (isDoubleTap) {
      lastTap.current = null;
      touchZoomAt.current = now;
      toggleZoomAt(touch.clientX, touch.clientY);
    } else {
      lastTap.current = { time: now, x: touch.clientX, y: touch.clientY };
    }
  };

  /* ---------- share: copy a direct link to this photo ---------- */

  const sharePhoto = async () => {
    if (!photo) return;
    tapFeedback(8);
    const url = `${window.location.origin}/gallery?photo=${photo.id}`;
    const ok = await copyText(url);
    if (!ok) {
      toast.danger("Could not copy the link");
      return;
    }
    setShared(true);
    toast.success("Photo link copied");
    window.dispatchEvent(
      new CustomEvent("mrps:bot", { detail: { message: "Link copied!" } }),
    );
    if (shareTimer.current) window.clearTimeout(shareTimer.current);
    shareTimer.current = window.setTimeout(() => setShared(false), 2200);
  };

  return (
    <Sheet
      open={open}
      onClose={onClose}
      size="lg"
      title={photo?.title}
      description={photo ? `${photo.location} · ${photo.year}` : undefined}
      footer={
        photo ? (
          <div className="mrps-lightbox__footer">
            <Text variant="footnote" tone="secondary" weight="semibold" as="span">
              Photo {(index ?? 0) + 1} of {photos.length}
            </Text>
            <div className="mrps-lightbox__nav">
              <Button
                variant="gray"
                pill
                className="mrps-lightbox__btn mrps-lightbox__btn--prev"
                leadingIcon={<IoChevronBack aria-hidden />}
                onClick={() => {
                  tapFeedback(5);
                  step(-1);
                }}
                disabled={photos.length < 2}
              >
                Previous
              </Button>
              <Button
                variant="gray"
                pill
                className="mrps-lightbox__btn mrps-lightbox__btn--share"
                leadingIcon={shared ? <IoCheckmark aria-hidden /> : <IoShareOutline aria-hidden />}
                onClick={sharePhoto}
              >
                {shared ? "Link copied" : "Share"}
              </Button>
              <Button
                variant="gray"
                pill
                className="mrps-lightbox__btn mrps-lightbox__btn--close"
                leadingIcon={<IoCloseOutline aria-hidden />}
                onClick={() => {
                  tapFeedback(6);
                  onClose();
                }}
              >
                Close
              </Button>
              <Button
                variant="gray"
                pill
                className="mrps-lightbox__btn mrps-lightbox__btn--next"
                trailingIcon={<IoChevronForward aria-hidden />}
                onClick={() => {
                  tapFeedback(5);
                  step(1);
                }}
                disabled={photos.length < 2}
              >
                Next
              </Button>
            </div>
          </div>
        ) : undefined
      }
    >
      {photo ? (
        <div className="mrps-stack-fluid" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
          <div
            ref={stageRef}
            className="mrps-lightbox__stage"
            data-zoomed={zoom ? "true" : undefined}
            onDoubleClick={handleDoubleClick}
          >
            <img
              key={photo.id}
              className="mrps-lightbox__img"
              src={photo.src}
              srcSet={gallerySrcSet(photo.src)}
              sizes="(max-width: 1024px) 100vw, 1024px"
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              decoding="async"
              draggable={false}
              style={
                zoom
                  ? {
                      transform: `scale(${ZOOM_SCALE})`,
                      transformOrigin: `${zoom.x}% ${zoom.y}%`,
                    }
                  : undefined
              }
            />
            <button
              type="button"
              className="mrps-lightbox__zoom"
              aria-label={zoom ? "Zoom out" : "Zoom in"}
              aria-pressed={zoom ? true : false}
              onClick={toggleZoomCenter}
            >
              {zoom ? <IoContractOutline aria-hidden /> : <IoExpandOutline aria-hidden />}
            </button>
          </div>
          <Text variant="footnote" tone="tertiary" className="mrps-lightbox__hint">
            <span className="mrps-lightbox__hint-fine">Double-click the photo to zoom in</span>
            <span className="mrps-lightbox__hint-touch">Double-tap the photo to zoom in</span>
          </Text>
          <Text variant="body" tone="secondary">
            {photo.subtitle}
          </Text>
          {photo.exif ? (
            <Descriptions header="Camera details" columns={2}>
              <DescriptionItem label="Lens" value={photo.exif.lens} />
              <DescriptionItem label="Aperture" value={photo.exif.aperture} />
              <DescriptionItem label="Shutter" value={photo.exif.shutter} />
              <DescriptionItem label="ISO" value={photo.exif.iso} />
            </Descriptions>
          ) : null}
          <div className="mrps-wrap-row">
            {photo.tags.map((tag) => (
              <Tag key={tag} size="sm">
                {tag}
              </Tag>
            ))}
          </div>
        </div>
      ) : null}
    </Sheet>
  );
}
