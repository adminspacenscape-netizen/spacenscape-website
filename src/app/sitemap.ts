import type { MetadataRoute } from "next";
import { posts } from "@/content/blog";
import { categories } from "@/content/categories";
import { services } from "@/content/services";
import { mediaInCategory } from "@/lib/media";
import { site } from "@/lib/site";

/** Update when content changes meaningfully (kept static so the sitemap is prerendered). */
const LAST_UPDATED = new Date("2026-12-03");
const abs = (p: string) => `${site.url}${p}`;

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, images?: string[], lastModified = LAST_UPDATED): MetadataRoute.Sitemap[number] => ({
    url: abs(path),
    lastModified,
    changeFrequency: "monthly",
    priority,
    ...(images ? { images } : {}),
  });

  return [
    page("/", 1),
    page("/services", 0.8),
    ...services.map((s) => page(`/services/${s.slug}`, 0.9)),
    page("/projects", 0.8),
    // image sitemap entries help the renders rank in Google Images
    ...categories.map((c) => page(`/projects/${c.slug}`, 0.7, mediaInCategory(c.slug).map((m) => abs(`${m.src}-1600.webp`)))),
    page("/about", 0.6),
    page("/faqs", 0.7),
    page("/contact", 0.8),
    page("/blog", 0.7),
    ...posts.map((p) => page(`/blog/${p.slug}`, 0.6, undefined, new Date(`${p.updated}T00:00:00Z`))),
    page("/privacy", 0.2),
    page("/terms", 0.2),
  ];
}
