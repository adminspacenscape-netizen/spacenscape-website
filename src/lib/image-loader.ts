/**
 * next/image loader for the pre-generated images in /public/media.
 * `src` is the manifest base path, e.g. "/media/kitchen/modular-kitchen-bangalore-01.b1b240f6".
 * Every image exists at exactly these widths (see scripts/build-media.mjs), so the
 * requested width is rounded up to the nearest file. Anything else is passed through.
 */
const WIDTHS = [480, 640, 800, 1200, 1600] as const;

export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  if (!src.startsWith("/media/")) return src;
  if (
    width > 1600 &&
    (src.startsWith("/media/_hero/") ||
      src.includes("/house-elevation-design-bangalore-17.") ||
      src.includes("/house-elevation-design-bangalore-66.") ||
      src.includes("/house-elevation-design-bangalore-75."))
  ) {
    return `${src}-2400.webp`;
  }
  const w = WIDTHS.find((x) => x >= width) ?? WIDTHS[WIDTHS.length - 1];
  return `${src}-${w}.webp`;
}
