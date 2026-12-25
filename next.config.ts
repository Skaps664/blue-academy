import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Keep links to the old booking page working.
  redirects: async () => [{ source: "/book.html", destination: "/book", permanent: true }],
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
