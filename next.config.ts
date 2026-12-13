import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
    agentUpgrade: "security",
  },
  cacheComponents: true,
  partialPrefetching: true,
  // Pages from the previous site that search engines and old links still point to.
  redirects() {
    return ["/commercial", "/residential-1", "/frequent-questions"].map(
      (source) => ({ source, destination: "/services", permanent: true }),
    );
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
