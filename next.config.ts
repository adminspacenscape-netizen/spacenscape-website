import type { NextConfig } from "next";
import { legacyRedirects } from "./src/lib/redirects";

const immutable = "public, max-age=31536000, immutable";

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
    // Tailwind CSS is small (~15 kB gzipped): ship it inside the HTML instead of as a
    // render-blocking request, so first paint and the hero image are not held up by it
    inlineCss: false, // measured: inlining triples the CSS in the HTML (style tag + RSC payload) and scored worse
    // tree-shake these packages' barrel exports
    optimizePackageImports: ["motion", "gsap"],
  },
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  reactStrictMode: true,

  images: {
    // All images are pre-generated at build time (scripts/build-media.mjs) in exactly
    // these widths, and served as static files by the CDN through this loader.
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    deviceSizes: [480, 640, 800, 1200, 1600, 2400],
    imageSizes: [],
    qualities: [74],
  },

  async redirects() {
    return legacyRedirects;
  },

  async headers() {
    return [
      { source: "/media/:path*", headers: [{ key: "Cache-Control", value: immutable }] },
      {
        source: "/reels/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }],
      },
      {
        source: "/og/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
      {
        source: "/:path*",
        headers: [
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },

  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
