import type { CSSProperties, Ref } from "react";
import {
  photoAvifSrcSet,
  photoDefaultSrc,
  type GalleryPhoto,
} from "@/config/gallery";

interface PhotoPictureProps {
  photo: GalleryPhoto;
  /** Responsive `sizes` hint so browsers pick the right AVIF width. */
  sizes: string;
  className?: string;
  imgClassName?: string;
  imgStyle?: CSSProperties;
  imgRef?: Ref<HTMLImageElement>;
  alt?: string;
  loading?: "lazy" | "eager";
  fetchPriority?: "high" | "low" | "auto";
  draggable?: boolean;
}

/**
 * One photo, one format: AVIF.
 * - `srcset` offers 480w / 800w / up to 1280w AVIF variants and `sizes` lets
 *   the browser download only the smallest file that fits its slot and pixel
 *   density;
 * - width/height reserve space so the grid never jumps while photos load;
 * - no JPEG fallback is stored — it was 6 MB of build weight that modern
 *   browsers never requested.
 */
export function PhotoPicture({
  photo,
  sizes,
  className,
  imgClassName,
  imgStyle,
  imgRef,
  alt,
  loading = "lazy",
  fetchPriority,
  draggable = false,
}: PhotoPictureProps) {
  return (
    <img
      ref={imgRef}
      src={photoDefaultSrc(photo)}
      srcSet={photoAvifSrcSet(photo)}
      sizes={sizes}
      width={photo.width}
      height={photo.height}
      alt={alt ?? photo.alt}
      className={[className, imgClassName].filter(Boolean).join(" ") || undefined}
      style={imgStyle}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
      draggable={draggable}
    />
  );
}
