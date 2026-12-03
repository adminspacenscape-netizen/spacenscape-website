# Space N Scape: website

Next.js 16 (App Router, Cache Components) · Tailwind CSS 4 · GSAP + ScrollTrigger + SplitText · Lenis · Motion (Framer Motion).
Every route is prerendered to static HTML, so it deploys to Vercel with no server work per visit.

```bash
pnpm install
pnpm dev        # builds the image set, then starts next dev
pnpm build      # builds the image set, then next build (this is what Vercel runs)
pnpm lint
```

## Pages

| Route | Purpose / main keyword |
|---|---|
| `/` | Architects, builders & interior designers in Bangalore |
| `/services` and `/services/{architecture,construction,interior-design}` | One page per service, with Service + FAQPage schema |
| `/projects` and `/projects/{elevations,living-room,bedroom,kitchen,dining,kids-room,construction}` | Portfolio hub and one indexable gallery per category, with ImageGallery schema and image sitemap entries |
| `/about`, `/faqs` (pricing + cost estimator), `/contact` (WhatsApp lead form, pinned Google map) | |
| `/blog` and `/blog/<slug>` | SEO articles (BlogPosting + FAQPage schema, contents list, related posts) |
| `/privacy`, `/terms` | Privacy policy (DPDP Act 2023) and terms of use |

All old WordPress URLs (`/index.php/...`, demo pages, demo blog posts) are 301/308-redirected in `src/lib/redirects.ts`.

## Images: how to add or change them

Images live in **`media-src/<category>/`**, one folder per portfolio category. **That folder is the only place you edit.**

```
media-src/
├── elevations/      house-elevation-design-bangalore-01.webp …
├── living-room/     living-room-interior-bangalore-01.webp …
├── bedroom/  kitchen/  dining/  kids-room/  construction/
├── _brand/          logo, founder photo, floor plan (not shown in galleries)
└── og.json          which image is used as the social-share picture for each page
```

1. Drop a JPG, PNG or WebP into the right folder. Use a descriptive, hyphenated file name; it becomes the URL.
2. Run `pnpm media` (or just `pnpm dev`).

`scripts/build-media.mjs` then:

- writes 480 / 960 / 1600 px WebP versions to `public/media/` with a content hash in the name, so the CDN caches them for a year;
- writes `src/generated/media.json` (dimensions + a tiny blur placeholder for each image);
- writes 1200×630 JPEG share images to `public/og/`;
- deletes outputs whose source was removed.

These outputs are git-ignored and rebuilt on every Vercel build (~20 s from scratch). A custom `next/image` loader (`src/lib/image-loader.ts`) picks the right width, so nothing is resized at request time and Vercel Image Optimization isn't used.

A new image appears in its category gallery automatically. To feature it somewhere specific (hero, service page, cover), reference it with `pick("<category>", <number>)` in `src/content/*` or the page.

## Videos (reels)

Reels are pre-encoded and committed in `public/reels/` as AV1 WebM + H.264 MP4 + a WebP poster: 4:5, 576×720, at most 15 s (they loop), muted, under ~650 kB each, with `+faststart` so they stream progressively. They load only when scrolled near (`preload="none"`) and play only while on screen.

To add one, put a line in `scripts/reels.conf` (crop, length, title) and run:

```bash
pnpm encode-reels /path/to/folder/with/original/mp4s   # needs ffmpeg with libsvtav1 + libx264
```

Then list it in `reels` in `src/content/company.ts`.

## Motion

- **Desktop** (≥1024px, mouse, motion allowed): Lenis smooth scroll, GSAP line-by-line headline reveals, word-scrub paragraphs, parallax, image unclipping, a pinned horizontal "disciplines" section, a cursor-following category preview. GSAP and Lenis are **dynamically imported only on desktop**.
- **Mobile**: one IntersectionObserver fades content in; native scrolling.
- `prefers-reduced-motion` turns animation off everywhere.

Sections stay server components and opt into animation with data attributes. See `src/components/motion/Animate.tsx`.

## Content

All copy and business data live in `src/content/` and `src/lib/site.ts` (address, phones, socials, service areas). Change them there; metadata and JSON-LD update automatically.

### Writing a blog post

Add an entry to `posts` in `src/content/blog.ts`: slug, title, description, keywords, dates, a cover image key and the body as blocks (`p`, `h2`, `h3`, `ul`, `ol`, `table`, `note`, `image`). Inside text, `**bold**` and `[link](/path)` work. Add `"blog-<slug>": "<cover key>"` to `media-src/og.json` for its share image. The post then appears on `/blog`, on the home page (if it is among the newest three), in related posts and in the sitemap.

Good posts answer one question a homeowner searches for, and link to the matching service and gallery pages.

## Before launch: confirm with the client

- Prices, timelines and warranty (`src/content/faqs.ts`, `services.ts`) are the published figures from Dec 2026.
- The service-area localities in `src/lib/site.ts`.
- Opening hours and exact map coordinates, to add to the LocalBusiness schema in `src/lib/seo.ts`.
- The enquiry form opens WhatsApp. To also store leads, POST the form to a route handler or form service (see `EnquiryForm.tsx`).
- Add Vercel Analytics / Speed Insights, or the Google tag, if they want tracking.
- Have their lawyer review `/privacy` and `/terms` (`src/content/legal.ts`). Update the privacy policy if analytics, a form backend or a chat widget is added.
- Read through the blog posts: prices and timelines are their published figures; the rest is general guidance.
- Submit `https://spacenscape.com/sitemap.xml` in Google Search Console after the domain points to Vercel.
