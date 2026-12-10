import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  trailingSlash: false, // one canonical URL form: /courses, not /courses/
  async redirects() {
    return [
      {
        // single canonical host: www -> apex
        source: "/:path*",
        has: [{ type: "host", value: "www.enterprisesi.co" }],
        destination: "https://enterprisesi.co/:path*",
        permanent: true,
      },
    ];
  },
  images: {
    qualities: [75, 100],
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
