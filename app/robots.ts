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
    ],
    sitemap: "https://khujedekho.vercel.app/sitemap.xml",
    host: "https://khujedekho.vercel.app",
  };
}
