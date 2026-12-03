/** Anti-aliased 1.5px SVG ring that stays crisp on 1x displays (unlike CSS 1.5px borders). */
export function CircleRing({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 40 40" className={`pointer-events-none absolute inset-0 size-full transition-colors duration-500 ${className}`}>
      <circle cx="20" cy="20" r="19.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

