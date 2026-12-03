import manifest from "@/generated/media.json";

export type MediaItem = {
  key: string;
  src: string;
  width: number;
  height: number;
  blur: string;
};

const images = manifest.images as Record<string, Omit<MediaItem, "key">>;

/** Look up one image by its key: "<category>/<file name without extension>". */
export function media(key: string): MediaItem {
  const m = images[key];
  if (!m) throw new Error(`Unknown media key "${key}". Run \`pnpm media\` after adding files to media-src/.`);
  return { key, ...m };
}

/** Shorthand for numbered category images, e.g. pick("elevations", 75). */
const prefixes: Record<string, string> = {
  elevations: "house-elevation-design-bangalore",
  "living-room": "living-room-interior-bangalore",
  bedroom: "bedroom-interior-design-bangalore",
  "kids-room": "kids-room-interior-bangalore",
  kitchen: "modular-kitchen-bangalore",
  dining: "dining-room-interior-bangalore",
  construction: "house-construction-site-bangalore",
};

export function pick(category: keyof typeof prefixes | string, n: number): MediaItem {
  return media(`${category}/${prefixes[category]}-${String(n).padStart(2, "0")}`);
}

/** Every image in a category folder, in file order. */
export function mediaInCategory(category: string): MediaItem[] {
  return Object.keys(images)
    .filter((k) => k.startsWith(`${category}/`))
    .map(media);
}
