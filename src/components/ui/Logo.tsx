/**
 * Wordmark after the client's logo: SPACE / red rule with N / SCAPE. Text-based, so it stays crisp at any size.
 * The letters are drawn with CSS generated content: the mark is one image named by `title`, so screen
 * readers and contrast checkers see a graphic, not three loose words (it sits on photos and on paper).
 */
export function Logo({ className = "", title = "Space N Scape" }: { className?: string; title?: string }) {
  return (
    <span className={`inline-flex flex-col items-stretch leading-none select-none ${className}`} role="img" aria-label={title}>
      <span aria-hidden className="text-[0.95em] font-semibold tracking-[0.42em] [margin-right:-0.42em] before:content-['SPACE']" />
      <span aria-hidden className="my-[0.22em] flex items-center gap-[0.35em]">
        <span className="h-px flex-1 bg-accent" />
        <span className="text-[0.42em] font-bold text-accent before:content-['N']" />
        <span className="h-px flex-1 bg-accent" />
      </span>
      <span aria-hidden className="text-[0.95em] font-semibold tracking-[0.42em] [margin-right:-0.42em] before:content-['SCAPE']" />
    </span>
  );
}
