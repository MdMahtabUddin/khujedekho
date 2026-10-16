// app/robots.ts - Production Crawler Directive for KhujeDekho
import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/admin/", "/owner/dashboard"],
      },
      {
        userAgent: "Googlebot",
        allow: "/",
        disallow: ["/api/", "/admin/", "/owner/dashboard"],
      },
      {
        userAgent: "Bingbot",
        allow: "/",
        disallow: ["/api/", "/admin/", "/owner/dashboard"],
      },
    ],
    sitemap: "https://khujedekho.vercel.app/sitemap.xml",
    host: "https://khujedekho.vercel.app",
  };
}
