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
    // Tourist photos are already-compressed WebP; cache optimized variants
    // for 31 days so repeat views don't re-run image transformations.
    minimumCacheTTL: 2678400,
    // Drop 2048/3840w variants (no layout here needs them) to shrink the
    // pool of paid image transformations.
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [56, 96, 128, 176, 256, 384],
    qualities: [70],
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
        // Tourist photos: long browser/CDN cache (was max-age=0, so every
        // repeat view revalidated). If a photo is ever replaced, rename the
        // file so visitors don't keep the old cached copy.
        source: "/tourist-photos/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      ...[
        "kagojpotro-icon.svg",
        "jibonrekha-icon.svg",
        "shasthobondhu-icon.svg",
        "mohor-icon.svg",
        "safarnama-icon.svg",
        "ghuredekho-icon.svg",
        "logo.svg",
      ].map((icon) => ({
        source: `/${icon}`,
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      })),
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
