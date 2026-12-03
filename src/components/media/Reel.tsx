"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { PlayIcon } from "@/components/ui/Icons";

const REDUCED = "(prefers-reduced-motion: reduce)";
const subscribe = (cb: () => void) => {
  const mq = window.matchMedia(REDUCED);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

type Props = { slug: string; title: string; className?: string };

/**
 * Portrait reel: nothing is downloaded until it is near the viewport (preload="none", and the
 * poster is only set then too: browsers fetch a poster eagerly, which would compete with the hero),
 * it plays muted while at least half visible and pauses when it leaves. AV1/WebM first,
 * H.264/MP4 for browsers without AV1 decoding. Reduced-motion users get a play button.
 */
export function Reel({ slug, title, className = "" }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [near, setNear] = useState(false);
  const reduced = useSyncExternalStore(subscribe, () => window.matchMedia(REDUCED).matches, () => false);
  const manual = reduced || blocked;

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "100% 0px" },
    );
    // in a horizontal rail, watch the rail itself: reels scrolled off to the side get their poster too
    io.observe(v.closest("ul") ?? v);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!v || reduced) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => setBlocked(true));
        else v.pause();
      },
      { threshold: 0.5 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [reduced]);

  return (
    <div className={`relative overflow-hidden bg-ink-2 ${className}`}>
      <video
        ref={ref}
        className="absolute inset-0 size-full object-cover"
        poster={near ? `/reels/${slug}.webp` : undefined}
        muted
        loop
        playsInline
        preload="none"
        aria-label={title}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        width={720}
        height={900}
      >
        <source src={`/reels/${slug}.webm`} type='video/webm; codecs="av01.0.05M.08"' />
        <source src={`/reels/${slug}.mp4`} type="video/mp4" />
      </video>
      {manual && !playing && (
        <button
          type="button"
          onClick={() => ref.current?.play()}
          className="absolute inset-0 grid place-items-center bg-ink/20 text-paper"
          aria-label={`Play: ${title}`}
        >
          <span className="grid size-16 place-items-center rounded-full bg-paper/90 text-ink">
            <PlayIcon aria-hidden className="size-5" />
          </span>
        </button>
      )}
    </div>
  );
}
