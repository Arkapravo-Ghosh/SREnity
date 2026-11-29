import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  devIndicators: false,
  // The demo workspace moved to its own app. Keep old links and in-flight OAuth returns working.
  // Temporary (307) so the targets can change; query strings are passed through automatically.
  redirects() {
    return [
      { source: "/demo", destination: "https://demo.srenity.tech/", permanent: false },
      { source: "/demo/:path*", destination: "https://demo.srenity.tech/:path*", permanent: false },
      { source: "/api/servicenow/callback", destination: "https://demo.srenity.tech/api/servicenow/callback", permanent: false },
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
