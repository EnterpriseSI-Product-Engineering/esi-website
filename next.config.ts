import type { NextConfig } from "next";
import { LEGACY_REDIRECTS } from "./lib/redirects.js";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  trailingSlash: false, // one canonical URL form: /courses, not /courses/
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        // single canonical host: www -> apex
        source: "/:path*",
        has: [{ type: "host", value: "www.enterprisesi.co" }],
        destination: "https://enterprisesi.co/:path*",
        permanent: true,
      },
      // moved pages: one permanent hop each (see lib/redirects.js)
      ...LEGACY_REDIRECTS.map((r) => ({ ...r, permanent: true })),
    ];
  },
  images: {
    qualities: [75, 100],
    formats: ["image/avif", "image/webp"],
  },
  cacheComponents: true,
  partialPrefetching: true,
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
