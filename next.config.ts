import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  experimental: {
    // Enable ISR for dynamic data fetching
    staleTimes: {
      dynamic: 30, // 30 seconds
    },
  },
  // Proxies PostHog through our own domain so ad-blockers that block
  // *.posthog.com don't silently drop analytics.
  async rewrites() {
    return [
      {
        source: "/ingest/static/:path*",
        destination: "https://eu-assets.i.posthog.com/static/:path*",
      },
      {
        source: "/ingest/array/:path*",
        destination: "https://eu-assets.i.posthog.com/array/:path*",
      },
      {
        source: "/ingest/:path*",
        destination: "https://eu.i.posthog.com/:path*",
      },
    ];
  },
  // The resume used to be a static file at /resume.pdf. Anything already shared
  // with that URL keeps working and now gets counted like every other access.
  async redirects() {
    return [
      {
        source: "/resume.pdf",
        destination: "/resume?source=legacy-url",
        permanent: false,
      },
    ];
  },
  // Required for the PostHog proxy - its API paths are trailing-slash sensitive.
  skipTrailingSlashRedirect: true,
};

export default nextConfig;
