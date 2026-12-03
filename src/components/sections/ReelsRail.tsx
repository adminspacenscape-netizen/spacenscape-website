"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeftBoldIcon, ArrowRightBoldIcon } from "@/components/ui/Icons";
import { CircleRing } from "@/components/ui/CircleRing";

/**
 * Horizontal rail: native swipe on touch, trackpad sideways scroll, plus previous/next buttons,
 * a progress bar you can click or drag to scrub through the rail, and click-and-drag for mouse users.
 */
export function ReelsRail({
  children,
  tone = "dark",
  label = "reels",
  className = "mt-14",
}: {
  children: ReactNode;
  /** dark: on an ink background; light: on paper */
  tone?: "dark" | "light";
  /** what the cards are, for the button labels */
  label?: string;
  className?: string;
}) {
  const t =
    tone === "dark"
      ? {
          track: "bg-paper/15",
          bar: "bg-accent",
          // red ring and arrow; on hover the circle fills red and the arrow turns white
          btn: "text-accent hover:bg-accent hover:text-white",
          ring: "text-accent",
        }
      : {
          track: "bg-ink/12",
          bar: "bg-accent",
          btn: "text-accent hover:bg-accent hover:text-white",
          ring: "text-accent",
        };
  const rail = useRef<HTMLUListElement>(null);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const [progress, setProgress] = useState(0);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    const sync = () => {
      const max = el.scrollWidth - el.clientWidth;
      setProgress(max > 0 ? el.scrollLeft / max : 0);
      setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft > max - 8 });
    };
    sync();
    el.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      el.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, []);

  const step = (dir: 1 | -1) => {
    const el = rail.current;
    if (!el) return;
    const card = el.querySelector("li");
    const by = card ? card.getBoundingClientRect().width + 16 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * by, behavior: "smooth" });
  };

  // progress bar as a scrubber: click to jump there, drag along it to slide the rail
  const bar = useRef<HTMLDivElement>(null);
  const scrubbing = useRef(false);
  const seek = (clientX: number, behavior: ScrollBehavior) => {
    const el = rail.current;
    const b = bar.current;
    if (!el || !b) return;
    const r = b.getBoundingClientRect();
    const f = Math.min(1, Math.max(0, (clientX - r.left) / r.width));
    el.scrollTo({ left: f * (el.scrollWidth - el.clientWidth), behavior });
  };
  const endScrub = () => {
    scrubbing.current = false;
    // snapping comes back on, so the rail settles on the nearest card
    if (rail.current) delete rail.current.dataset.dragging;
  };

  return (
    <div className={className}>
      <ul
        ref={rail}
        data-lenis-prevent-horizontal
        className="no-scrollbar flex cursor-grab snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-[clamp(1.25rem,4vw,3.5rem)] px-[clamp(1.25rem,4vw,3.5rem)] pb-2 select-none active:cursor-grabbing data-[dragging=true]:snap-none"
        onPointerDown={(e) => {
          if (e.pointerType !== "mouse" || e.button !== 0) return;
          drag.current = { x: e.clientX, left: e.currentTarget.scrollLeft, moved: false };
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d) return;
          const dx = e.clientX - d.x;
          if (!d.moved && Math.abs(dx) > 4) {
            d.moved = true;
            e.currentTarget.dataset.dragging = "true";
            e.currentTarget.setPointerCapture(e.pointerId);
          }
          if (d.moved) e.currentTarget.scrollLeft = d.left - dx;
        }}
        onPointerUp={(e) => {
          const el = e.currentTarget;
          drag.current = null;
          delete el.dataset.dragging;
        }}
        onClickCapture={(e) => {
          // a drag should not also count as a click on a reel
          if (rail.current?.dataset.dragging) e.preventDefault();
        }}
      >
        {children}
      </ul>

      <div className="wrap mt-10 flex items-center gap-6">
        {/* tall invisible hit area around the 1px line; the line thickens on hover to show it can be clicked */}
        <div
          ref={bar}
          role="slider"
          tabIndex={0}
          aria-label={`Scroll through ${label}`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress * 100)}
          className="group/bar flex-1 cursor-pointer touch-none py-4 outline-offset-4"
          onPointerDown={(e) => {
            if (e.button !== 0) return;
            scrubbing.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            seek(e.clientX, "smooth");
          }}
          onPointerMove={(e) => {
            if (!scrubbing.current) return;
            if (rail.current) rail.current.dataset.dragging = "true"; // no snapping while dragging
            seek(e.clientX, "instant");
          }}
          onPointerUp={endScrub}
          onPointerCancel={endScrub}
          onKeyDown={(e) => {
            const el = rail.current;
            if (!el) return;
            const keys: Record<string, () => void> = {
              ArrowRight: () => step(1),
              ArrowLeft: () => step(-1),
              Home: () => el.scrollTo({ left: 0, behavior: "smooth" }),
              End: () => el.scrollTo({ left: el.scrollWidth, behavior: "smooth" }),
            };
            if (keys[e.key]) {
              e.preventDefault();
              keys[e.key]();
            }
          }}
        >
          <div className={`relative h-[3px] scale-y-[0.34] transition-transform duration-300 group-hover/bar:scale-y-100 ${t.track}`}>
            <span className={`absolute inset-y-0 left-0 w-full origin-left ${t.bar} transition-transform duration-300`} style={{ transform: `scaleX(${Math.max(0.08, progress)})` }} />
          </div>
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => step(-1)}
            disabled={edges.start}
            aria-label={`Previous ${label}`}
            className={`group/btn relative grid size-12 place-items-center rounded-full transition-colors duration-500 disabled:pointer-events-none disabled:opacity-30 ${t.btn}`}
          >
            <CircleRing className={t.ring} />
            <ArrowLeftBoldIcon aria-hidden className="relative size-5" />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            disabled={edges.end}
            aria-label={`Next ${label}`}
            className={`group/btn relative grid size-12 place-items-center rounded-full transition-colors duration-500 disabled:pointer-events-none disabled:opacity-30 ${t.btn}`}
          >
            <CircleRing className={t.ring} />
            <ArrowRightBoldIcon aria-hidden className="relative size-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
