"use client";

import { useState } from "react";
import { site } from "@/lib/site";
import { ArrowUpRightIcon, MapPinIcon } from "@/components/ui/Icons";

/**
 * Google Map pinned on the studio. `loading="lazy"` keeps it off the critical path.
 * The map ignores the mouse until it is clicked, so scrolling the page past it never gets
 * caught by the map (which also made smooth scrolling stutter).
 */
export function MapEmbed() {
  const [active, setActive] = useState(false);
  return (
    <div
      className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-ink/10 bg-paper-2 lg:aspect-[21/8]"
      onMouseLeave={() => setActive(false)}
      data-lenis-prevent={active ? "" : undefined}
    >
      <div aria-hidden className="absolute inset-0 grid place-items-center [background-image:radial-gradient(circle_at_center,rgba(17,16,14,0.08)_1px,transparent_1px)] [background-size:22px_22px]">
        <span className="grid size-14 place-items-center rounded-full bg-ink text-paper">
          <MapPinIcon className="size-6" />
        </span>
      </div>
      <iframe
        src={site.mapsEmbed}
        title="Map: Space N Scape studio, Uttarahalli, Bengaluru"
        className={`absolute inset-0 size-full border-0 grayscale-[35%] ${active ? "" : "pointer-events-none"}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
      {!active && (
        <button
          type="button"
          onClick={() => setActive(true)}
          className="group absolute inset-0 flex items-start justify-end p-4"
          aria-label="Interact with the map"
        >
          <span className="rounded-full bg-paper/90 px-4 py-2 text-xs font-semibold text-ink opacity-0 shadow transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
            Click to move the map
          </span>
        </button>
      )}
      <a
        href={site.mapsUrl}
        target="_blank"
        rel="noopener"
        className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-paper shadow-lg transition-colors hover:bg-ink-3"
      >
        Get directions <ArrowUpRightIcon aria-hidden className="size-4" />
      </a>
    </div>
  );
}
