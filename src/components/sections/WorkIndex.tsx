"use client";

import Link from "next/link";
import { useState } from "react";
import { m, useMotionValue, useSpring } from "motion/react";
import { Img } from "@/components/media/Img";
import type { MediaItem } from "@/lib/media";
import { ArrowRightBoldIcon } from "@/components/ui/Icons";
import { CircleRing } from "@/components/ui/CircleRing";

export type WorkRow = { slug: string; label: string; short: string; count: number; cover: MediaItem; alt: string };

/**
 * Category index. On desktop a preview of the hovered category follows the cursor;
 * on touch screens each row carries its own thumbnail.
 */
export function WorkIndex({ rows }: { rows: WorkRow[] }) {
  const [active, setActive] = useState<number | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 22, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 180, damping: 22, mass: 0.6 });

  return (
    <div
      className="relative"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set(e.clientX - r.left);
        y.set(e.clientY - r.top);
      }}
      onPointerLeave={() => setActive(null)}
    >
      <ul className="border-t border-ink/15">
        {rows.map((row, i) => (
          <li key={row.slug} className="border-b border-ink/15">
            <Link
              href={`/projects/${row.slug}`}
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              className="group grid grid-cols-[4.5rem_1fr_auto] items-center gap-4 py-5 sm:grid-cols-[3rem_1fr_auto] sm:py-7 lg:grid-cols-[4rem_1.3fr_1fr_auto] lg:gap-8"
            >
              <span className="relative block aspect-square overflow-hidden rounded-md sm:hidden">
                <Img item={row.cover} alt={row.alt} sizes="72px" className="object-cover" />
              </span>
              <span className="hidden text-xs font-semibold tracking-widest text-muted sm:block">{String(i + 1).padStart(2, "0")}</span>
              <span className="display text-3xl transition-transform duration-700 ease-out-expo group-hover:translate-x-3 sm:text-5xl lg:text-6xl">
                {row.label}
              </span>
              <span className="hidden text-sm leading-relaxed text-muted lg:block">{row.short}</span>
              <span className="flex items-center gap-4 text-sm text-muted">
                <span className="hidden sm:inline">{row.count}</span>
                {/* soft red ring and red arrow; on hover the circle fills red and the arrow turns white */}
                <span className="relative grid size-10 place-items-center rounded-full text-accent transition-colors duration-500 group-hover:bg-accent group-hover:text-white">
                  <CircleRing className="text-accent/55 group-hover:text-accent" />
                  <ArrowRightBoldIcon aria-hidden className="relative size-4" />
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {/* cursor-following preview (desktop) */}
      <m.div
        aria-hidden
        style={{ x: sx, y: sy }}
        className="pointer-events-none absolute top-0 left-0 z-10 hidden lg:block"
      >
        <m.div
          initial={false}
          animate={{ scale: active === null ? 0.6 : 1, opacity: active === null ? 0 : 1, rotate: active === null ? -6 : 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative -mt-[11rem] -ml-[9rem] h-[22rem] w-[18rem] overflow-hidden rounded-lg shadow-[0_40px_80px_-30px_rgba(17,16,14,0.5)]"
        >
          {rows.map((row, i) => (
            <div
              key={row.slug}
              className="absolute inset-0 transition-[opacity,transform] duration-700 ease-out-expo"
              style={{ opacity: active === i ? 1 : 0, transform: active === i ? "scale(1)" : "scale(1.15)" }}
            >
              <Img item={row.cover} alt="" sizes="288px" className="object-cover" />
            </div>
          ))}
        </m.div>
      </m.div>
    </div>
  );
}
