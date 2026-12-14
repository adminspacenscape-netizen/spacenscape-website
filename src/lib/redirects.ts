/**
 * 301/308 map from the old WordPress site (every URL in its sitemap used /index.php/…).
 * Real pages go to their new equivalent; the ~80 theme-demo leftovers go to the closest
 * real page, so old search results and backlinks keep their value instead of 404ing.
 */
type Redirect = { source: string; destination: string; permanent: true };

const pages: Record<string, string> = {
  "about-us": "/about",
  "our-services": "/services",
  "architectural-services": "/services/architecture",
  "construction-services": "/services/construction",
  "interior-designing-decoration": "/services/interior-design",
  faqs: "/faqs",
  contacts: "/contact",
  "our-team": "/about",
  "our-process": "/about",
  portfolio: "/projects",
  blog: "/blog",
};

const r = (source: string, destination: string): Redirect => ({ source, destination, permanent: true });

export const legacyRedirects: Redirect[] = [
  // core pages, with and without the old /index.php prefix
  ...Object.entries(pages).flatMap(([slug, to]) =>
    `/${slug}` === to ? [r(`/index.php/${slug}`, to)] : [r(`/index.php/${slug}`, to), r(`/${slug}`, to)],
  ),

  // sub-pages of old sections
  r("/index.php/our-services/:path+", "/services"),
  r("/index.php/our-team/:path+", "/about"),
  r("/index.php/portfolio/:path+", "/projects"),
  r("/portfolio/:path+", "/projects"),
  r("/index.php/portfolio-:layout", "/projects"),

  // old demo blog posts and archives go to the new blog; the rest of the theme demo to home
  r("/index.php/:year(\\d{4})/:path*", "/blog"),
  r("/index.php/category/:path*", "/blog"),
  r("/index.php/tag/:path*", "/blog"),
  r("/index.php/author/:path*", "/blog"),
  r("/index.php", "/"),
  r("/index.php/:path*", "/"),
  r("/home-:n", "/"),
  r("/shop", "/"),
  r("/cart", "/"),
  r("/checkout", "/"),
  r("/my-account", "/"),

  // Image base paths (e.g. /media/kitchen/x.b1b240f6) appear as strings in the page payload,
  // and Google crawls them; they are not files, so send them to the largest real size
  r("/media/:dir/:file([^/]+\\.[0-9a-f]{8})", "/media/:dir/:file-1600.webp"),
];
