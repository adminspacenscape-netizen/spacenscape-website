"use client";

import { useEffect, useState } from "react";
import { Img } from "@/components/media/Img";
import type { MediaItem } from "@/lib/media";

/**
 * Secondary hero slideshow layers. Mounted after initial paint so they never compete
 * with the LCP image on load, while still ready well before the first crossfade (6.3s).
 */
export function HeroSlides({ slides }: { slides: [MediaItem, MediaItem] }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => setReady(true), 2200);
    return () => window.clearTimeout(id);
  }, []);

  if (!ready) return null;

  return (
    <>
      <div className="hero-l2 absolute inset-0 opacity-0" style={{ animationDelay: "-2.2s" }}>
        <Img item={slides[0]} alt="" sizes="100vw" className="object-cover" />
      </div>
      <div className="hero-l3 absolute inset-0 opacity-0" style={{ animationDelay: "-2.2s" }}>
        <Img item={slides[1]} alt="" sizes="100vw" className="object-cover" />
      </div>
    </>
  );
}

