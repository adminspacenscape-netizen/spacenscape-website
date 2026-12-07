import Image from "next/image";
import type { MediaItem } from "@/lib/media";

type Props = {
  item: MediaItem;
  alt: string;
  /** Rendered width hint for srcset selection, e.g. "(min-width: 1024px) 50vw, 100vw" */
  sizes: string;
  className?: string;
  /** Fill the parent (parent must be positioned and sized). Default true. */
  fill?: boolean;
  /** Above-the-fold image: fetch eagerly with high priority (use for the LCP image only). */
  priority?: boolean;
  /** Fetch and decode ahead of time at normal priority: for images that slide in mid-animation
   *  (e.g. a pinned horizontal track), so they never decode while moving. */
  eager?: boolean;
};

/**
 * next/image over the pre-generated set: correct srcset from the custom loader, an inline
 * blur placeholder, intrinsic dimensions (no layout shift) and native lazy loading.
 */
export function Img({ item, alt, sizes, className = "", fill = true, priority = false, eager = false }: Props) {
  const common = {
    src: item.src,
    sizes,
    placeholder: "blur" as const,
    blurDataURL: item.blur,
    className,
    ...(priority ? { preload: true, fetchPriority: "high" as const, loading: "eager" as const } : { loading: eager ? ("eager" as const) : ("lazy" as const) }),
  };
  return fill ? (
    <Image {...common} alt={alt} fill />
  ) : (
    <Image {...common} alt={alt} width={item.width} height={item.height} />
  );
}
