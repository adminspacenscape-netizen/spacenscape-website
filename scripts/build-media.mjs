#!/usr/bin/env node
/**
 * Builds the responsive image set from media-src/.
 *
 *   media-src/<category>/<name>.(webp|jpg|png)        ← curated originals (the source of truth, in git)
 *   public/media/<category>/<name>.<hash>-<width>.webp ← generated, content-hashed → cached forever by the CDN
 *   public/og/<key>.jpg                                ← 1200×630 share images listed in media-src/og.json
 *   src/generated/media.json                           ← generated manifest (size, ratio, blur placeholder)
 *
 * Every image gets the same widths (WIDTHS: 640–800 fit a phone at 1.75–2x, 1200 a phone at 3x), never upscaled, so the custom
 * next/image loader (src/lib/image-loader.ts) can map any requested width to a file
 * without a lookup. Nothing is resized at request time, so the site does not use
 * Vercel's paid Image Optimization at all.
 *
 * Incremental: an output is only written when it is missing or older than its source.
 * Runs before `next dev` and `next build` (see package.json).
 */
import { readdir, stat, mkdir, writeFile, readFile, unlink } from "node:fs/promises";
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import path from "node:path";
import os from "node:os";
import sharp from "sharp";

export const WIDTHS = [480, 640, 800, 1200, 1600];
const HERO_WIDTHS = [480, 640, 800, 1200, 1600, 2400];
const QUALITY = 74;
const HERO_QUALITY = 76;
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const SRC = path.join(ROOT, "media-src");
const OUT = path.join(ROOT, "public", "media");
const OG_OUT = path.join(ROOT, "public", "og");
const MANIFEST = path.join(ROOT, "src", "generated", "media.json");
const expected = new Set();

sharp.concurrency(1); // parallelise across files instead

async function newer(src, out) {
  if (!existsSync(out)) return true;
  const [a, b] = await Promise.all([stat(src), stat(out)]);
  return a.mtimeMs > b.mtimeMs;
}

async function processOne(category, file) {
  const name = file.replace(/\.(webp|jpe?g|png)$/i, "");
  const src = path.join(SRC, category, file);
  const outDir = path.join(OUT, category);
  await mkdir(outDir, { recursive: true });

  const buf = await readFile(src);
  const hash = createHash("sha1").update(buf).digest("hex").slice(0, 8);
  const base = `${name}.${hash}`;
  const meta = await sharp(buf).metadata();
  const w = meta.width;
  const h = meta.height;

  const widths = w > 1600 ? HERO_WIDTHS : WIDTHS;
  const quality = w > 1600 ? HERO_QUALITY : QUALITY;
  for (const width of widths) {
    const out = path.join(outDir, `${base}-${width}.webp`);
    expected.add(out);
    if (!(await newer(src, out))) continue;
    await sharp(src)
      .resize({ width: Math.min(width, w), withoutEnlargement: true })
      .webp({ quality, effort: 5, smartSubsample: true })
      .toFile(out);
  }

  // 12px-wide blur placeholder, inlined in the HTML (≈150–300 bytes each)
  const blurBuf = await sharp(src).resize(12).webp({ quality: 40 }).toBuffer();

  return [
    `${category}/${name}`,
    {
      src: `/media/${category}/${base}`,
      width: w,
      height: h,
      blur: `data:image/webp;base64,${blurBuf.toString("base64")}`,
    },
  ];
}

async function main() {
  const t0 = Date.now();
  const categories = (await readdir(SRC, { withFileTypes: true }))
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();

  const jobs = [];
  for (const category of categories) {
    const files = (await readdir(path.join(SRC, category)))
      .filter((f) => /\.(webp|jpe?g|png)$/i.test(f))
      .sort();
    for (const f of files) jobs.push([category, f]);
  }

  const results = [];
  const limit = Math.max(2, Math.min(8, os.cpus().length));
  let i = 0;
  await Promise.all(
    Array.from({ length: limit }, async () => {
      while (i < jobs.length) {
        const job = jobs[i++];
        results.push(await processOne(...job));
      }
    }),
  );

  // remove outputs that no longer have a source (renamed / deleted / re-hashed images)
  for (const category of await readdir(OUT).catch(() => [])) {
    const dir = path.join(OUT, category);
    for (const f of await readdir(dir).catch(() => [])) {
      const full = path.join(dir, f);
      if (!expected.has(full)) await unlink(full);
    }
  }

  // social share images
  const og = JSON.parse(await readFile(path.join(SRC, "og.json"), "utf8"));
  await mkdir(OG_OUT, { recursive: true });
  for (const [key, mediaKey] of Object.entries(og)) {
    if (key.startsWith("_")) continue;
    const file = (await readdir(path.join(SRC, path.dirname(mediaKey)))).find((f) =>
      f.replace(/\.(webp|jpe?g|png)$/i, "") === path.basename(mediaKey),
    );
    if (!file) throw new Error(`og.json: ${mediaKey} not found in media-src`);
    const src = path.join(SRC, path.dirname(mediaKey), file);
    const out = path.join(OG_OUT, `${key}.jpg`);
    if (!(await newer(src, out)) && !(await newer(path.join(SRC, "og.json"), out))) continue;
    await sharp(src).resize(1200, 630, { fit: "cover", position: "attention" }).jpeg({ quality: 80, mozjpeg: true }).toFile(out);
  }

  results.sort((a, b) => a[0].localeCompare(b[0], "en", { numeric: true }));
  await mkdir(path.dirname(MANIFEST), { recursive: true });
  await writeFile(
    MANIFEST,
    JSON.stringify({ widths: WIDTHS, images: Object.fromEntries(results) }, null, 0) + "\n",
  );
  console.log(`media: ${results.length} images × ${WIDTHS.length} widths ready in ${((Date.now() - t0) / 1000).toFixed(1)}s`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
