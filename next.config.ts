import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* standard config options */
  trailingSlash: false,
  compress: true,
  async redirects() {
    const govTabs = [
      "education",
      "jobs",
      "prizebond",
      "smart_tools",
      "share_market",
      "tax_bills",
      "health_vaccine",
      "nid",
      "brta",
      "passport",
      "gd_police",
      "land_mutation",
      "bdris",
      "public_demanded",
      "dncrp",
      "bmet",
    ];

    return [
      // 301 Permanent Redirect from www and legacy Vercel domains to primary khujedekho.xyz
      {
        source: "/:path*",
        has: [{ type: "host" as const, value: "www.khujedekho.xyz" }],
        destination: "https://khujedekho.xyz/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host" as const, value: "khujedekho.vercel.app" }],
        destination: "https://khujedekho.xyz/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host" as const, value: "khujedekho-beta.vercel.app" }],
        destination: "https://khujedekho.xyz/:path*",
        permanent: true,
      },
      // Clean Gov-Services URLs (match query param ?tab=... properly via `has`)
      ...govTabs.map((tab) => ({
        source: "/gov-services",
        has: [{ type: "query" as const, key: "tab", value: tab }],
        destination: `/gov-services-${tab}`,
        permanent: true,
      })),
      // Fallback redirect for bare /gov-services URL (default to the কাগজপত্র portal landing)
      { source: "/gov-services", destination: "/gov_services", permanent: true },
    ];
  },
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        // Verified Wikimedia Commons photos for GhureDekho tourist places
        protocol: "https",
        hostname: "upload.wikimedia.org",
      },
      {
        protocol: "https",
        hostname: "thumb.wikimedia.org",
      },
      {
        protocol: "https",
        hostname: "d13mylkkj3ppm7.cloudfront.net",
      },
      {
        protocol: "https",
        hostname: "www.liveprice.live",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(self), geolocation=(self)",
          },
          {
            key: "X-DNS-Prefetch-Control",
            value: "on",
          },
        ],
      },
      {
        source: "/logo-app-icon.jpg",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/manifest.json",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow",
          },
        ],
      },
      {
        source: "/sw.js",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow",
          },
        ],
      },
      {
        source: "/logo-icon.svg",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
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
  experimental: {
    agentUpgrade: "security",
  },
};

export default nextConfig;
