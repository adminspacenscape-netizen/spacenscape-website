"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { Img } from "@/components/media/Img";
import type { MediaItem } from "@/lib/media";
import { ArrowLeftBoldIcon, ArrowRightBoldIcon } from "@/components/ui/Icons";
import { CircleRing } from "@/components/ui/CircleRing";

export type GalleryItem = MediaItem & { alt: string };

/**
 * Masonry gallery (CSS columns, so no layout JS and no shift: every image carries its
 * intrinsic ratio) with a keyboard- and swipe-friendly lightbox.
 */
export function Gallery({ items }: { items: GalleryItem[] }) {
  const [index, setIndex] = useState<number | null>(null);
  const opener = useRef<HTMLButtonElement | null>(null);

  const close = useCallback(() => {
    setIndex(null);
    opener.current?.focus();
  }, []);

  return (
    <>
      <ul className="columns-2 gap-3 sm:gap-4 md:columns-3 xl:columns-4">
        {items.map((item, i) => (
          <li key={item.key} className="mb-3 break-inside-avoid sm:mb-4" data-reveal style={{ ["--d" as string]: `${(i % 4) * 0.06}s` }}>
            <button
              type="button"
              onClick={(e) => {
                opener.current = e.currentTarget;
                setIndex(i);
              }}
              className="group relative block w-full overflow-hidden rounded-md bg-paper-2"
              style={{ aspectRatio: `${item.width} / ${item.height}` }}
              aria-label={`Open image: ${item.alt}`}
            >
              <Img
                item={item}
                alt={item.alt}
                sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 50vw"
                className="object-cover transition-transform duration-[1.4s] ease-out-expo group-hover:scale-[1.05]"
              />
              <span className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/15" />
            </button>
          </li>
        ))}
      </ul>

      <AnimatePresence>{index !== null && <Lightbox items={items} index={index} setIndex={setIndex} onClose={close} />}</AnimatePresence>
    </>
  );
}

function Lightbox({
  items,
  index,
  setIndex,
  onClose,
}: {
  items: GalleryItem[];
  index: number;
  setIndex: (i: number) => void;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const startX = useRef<number | null>(null);
  const [dir, setDir] = useState(0);
  const item = items[index];

  const go = useCallback(
    (d: number) => {
      setDir(d);
      setIndex((index + d + items.length) % items.length);
    },
    [index, items.length, setIndex],
  );

  useEffect(() => {
    closeRef.current?.focus();
    const lenis = window.__lenis;
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    return () => {
      lenis?.start();
      document.documentElement.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose]);

  return (
    <m.div
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed inset-0 z-[70] flex flex-col bg-ink/96 text-paper backdrop-blur-sm"
      onPointerDown={(e) => (startX.current = e.clientX)}
      onPointerUp={(e) => {
        if (startX.current === null) return;
        const dx = e.clientX - startX.current;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        startX.current = null;
      }}
      data-lenis-prevent
    >
      <div className="wrap flex h-18 shrink-0 items-center justify-between text-sm">
        <span className="tabular-nums text-paper/60">
          {String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
        </span>
        <button ref={closeRef} type="button" onClick={onClose} className="rounded-full border border-paper/25 px-5 py-2.5 hover:bg-paper hover:text-ink">
          Close
        </button>
      </div>

      <div className="relative flex-1">
        <AnimatePresence initial={false} custom={dir}>
          <m.div
            key={item.key}
            custom={dir}
            initial={{ opacity: 0, x: dir * 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir * -60 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-4 sm:inset-x-20 sm:inset-y-4"
          >
            <Img item={item} alt={item.alt} sizes="100vw" className="object-contain" />
          </m.div>
        </AnimatePresence>
        <button type="button" onClick={() => go(-1)} aria-label="Previous image" className="group/btn absolute top-1/2 left-3 hidden size-12 -translate-y-1/2 place-items-center rounded-full text-paper transition-colors duration-500 hover:bg-accent hover:text-white sm:grid">
          <CircleRing className="text-paper/30 group-hover/btn:text-accent" />
          <ArrowLeftBoldIcon aria-hidden className="relative size-5" />
        </button>
        <button type="button" onClick={() => go(1)} aria-label="Next image" className="group/btn absolute top-1/2 right-3 hidden size-12 -translate-y-1/2 place-items-center rounded-full text-paper transition-colors duration-500 hover:bg-accent hover:text-white sm:grid">
          <CircleRing className="text-paper/30 group-hover/btn:text-accent" />
          <ArrowRightBoldIcon aria-hidden className="relative size-5" />
        </button>
      </div>
      <p className="wrap shrink-0 py-5 text-center text-sm text-paper/60">{item.alt}</p>
    </m.div>
  );
}
