// app/robots.ts - Production Crawler Directive for KhujeDekho
import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/admin/", "/sentu", "/sentu/", "/owner/dashboard", "/login"],
      },
      {
        userAgent: "Googlebot",
        allow: "/",
        disallow: ["/api/", "/admin/", "/sentu", "/sentu/", "/owner/dashboard", "/login"],
      },
      {
        userAgent: "Googlebot-Image",
        allow: ["/", "/logo-app-icon.jpg", "/logo-icon.svg"],
        disallow: ["/api/"],
      },
      {
        userAgent: "Bingbot",
        allow: "/",
        disallow: ["/api/", "/admin/", "/sentu", "/sentu/", "/owner/dashboard", "/login"],
      },
      {
        userAgent: "Applebot",
        allow: "/",
        disallow: ["/api/", "/admin/", "/sentu", "/sentu/", "/owner/dashboard", "/login"],
      },
      {
        userAgent: "DuckDuckBot",
        allow: "/",
        disallow: ["/api/", "/admin/", "/sentu", "/sentu/", "/owner/dashboard", "/login"],
      },
      {
        userAgent: "YandexBot",
        allow: "/",
        disallow: ["/api/", "/admin/", "/sentu", "/sentu/", "/owner/dashboard", "/login"],
      },
      {
        userAgent: "GPTBot",
        allow: "/",
        disallow: ["/api/", "/admin/", "/sentu", "/sentu/", "/owner/dashboard", "/login"],
      },
      {
        userAgent: "OAI-SearchBot",
        allow: "/",
        disallow: ["/api/", "/admin/", "/sentu", "/sentu/", "/owner/dashboard", "/login"],
      },
      {
        userAgent: "ChatGPT-User",
        allow: "/",
        disallow: ["/api/", "/admin/", "/sentu", "/sentu/", "/owner/dashboard", "/login"],
      },
      {
        userAgent: "ClaudeBot",
        allow: "/",
        disallow: ["/api/", "/admin/", "/sentu", "/sentu/", "/owner/dashboard", "/login"],
      },
      {
        userAgent: "Claude-SearchBot",
        allow: "/",
        disallow: ["/api/", "/admin/", "/sentu", "/sentu/", "/owner/dashboard", "/login"],
      },
      {
        userAgent: "Claude-User",
        allow: "/",
        disallow: ["/api/", "/admin/", "/sentu", "/sentu/", "/owner/dashboard", "/login"],
      },
      {
        userAgent: "PerplexityBot",
        allow: "/",
        disallow: ["/api/", "/admin/", "/sentu", "/sentu/", "/owner/dashboard", "/login"],
      },
      {
        userAgent: "Perplexity-User",
        allow: "/",
        disallow: ["/api/", "/admin/", "/sentu", "/sentu/", "/owner/dashboard", "/login"],
      },
      {
        userAgent: "Google-Extended",
        allow: "/",
        disallow: ["/api/", "/admin/", "/sentu", "/sentu/", "/owner/dashboard", "/login"],
      },
      {
        userAgent: "Applebot-Extended",
        allow: "/",
        disallow: ["/api/", "/admin/", "/sentu", "/sentu/", "/owner/dashboard", "/login"],
      },
      {
        userAgent: "meta-externalagent",
        allow: "/",
        disallow: ["/api/", "/admin/", "/sentu", "/sentu/", "/owner/dashboard", "/login"],
      },
      {
        userAgent: "Amazonbot",
        allow: "/",
        disallow: ["/api/", "/admin/", "/sentu", "/sentu/", "/owner/dashboard", "/login"],
      },
      {
        userAgent: "CCBot",
        allow: "/",
        disallow: ["/api/", "/admin/", "/sentu", "/sentu/", "/owner/dashboard", "/login"],
      },
      {
        userAgent: "cohere-ai",
        allow: "/",
        disallow: ["/api/", "/admin/", "/sentu", "/sentu/", "/owner/dashboard", "/login"],
      },
      {
        userAgent: "YouBot",
        allow: "/",
        disallow: ["/api/", "/admin/", "/sentu", "/sentu/", "/owner/dashboard", "/login"],
      },
      {
        userAgent: "DuckAssistBot",
        allow: "/",
        disallow: ["/api/", "/admin/", "/sentu", "/sentu/", "/owner/dashboard", "/login"],
      },
      {
        userAgent: "MistralAI-User",
        allow: "/",
        disallow: ["/api/", "/admin/", "/sentu", "/sentu/", "/owner/dashboard", "/login"],
      },
      {
        userAgent: "GoogleOther",
        allow: "/",
        disallow: ["/api/", "/admin/", "/sentu", "/sentu/", "/owner/dashboard", "/login"],
      },
      {
        userAgent: "AI2Bot",
        allow: "/",
        disallow: ["/api/", "/admin/", "/sentu", "/sentu/", "/owner/dashboard", "/login"],
      },
      {
        userAgent: "Diffbot",
        allow: "/",
        disallow: ["/api/", "/admin/", "/sentu", "/sentu/", "/owner/dashboard", "/login"],
      },
    ],
    sitemap: [
      "https://khujedekho.xyz/sitemap-index.xml",
      "https://khujedekho.xyz/sitemap.xml",
    ],
    host: "https://khujedekho.xyz",
  };
}
