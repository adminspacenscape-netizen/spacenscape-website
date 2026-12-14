/**
 * 410 Gone for URLs from before this site: the domain previously hosted gambling-spam
 * pages and a parked-domain "lander". Google still crawls them (Search Console, Dec 2026);
 * 410 tells it they are gone for good, so it drops them faster than with a 404.
 * The matcher limits the proxy to these paths, so normal pages never run it.
 */
export function proxy() {
  return new Response("Gone", {
    status: 410,
    headers: { "Content-Type": "text/plain; charset=utf-8", "X-Robots-Tag": "noindex" },
  });
}

export const config = {
  matcher: ["/wanboguanwangmanbetx/:path*", "/exclusive-distribution-agreement-in-italiano", "/lander"],
};
