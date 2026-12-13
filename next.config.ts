import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export for Cloudflare Pages: every route is prerendered to HTML
  // at build time and served from the edge. No Worker rendering needed.
  output: "export",
  trailingSlash: true,
  // Asset URLs live under /assets-v2/ so browsers that cached the
  // 2026-12-12 bad-content-type responses (immutable, same URLs) fetch
  // fresh copies. Safe to keep; remove only after those caches age out.
  assetPrefix: "/assets-v2",
  images: {
    // Static export has no image optimization server. A build-time
    // AVIF/WebP pipeline with a custom loader replaces this before launch;
    // after domain cutover the loader swaps to Cloudflare /cdn-cgi/image/.
    unoptimized: true,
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
