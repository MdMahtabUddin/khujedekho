// lib/enSeo.ts - Metadata helper for the English international pages (/en/*).
// Each English page declares hreflang alternates to its Bangla counterpart so
// Google can index both language versions; the Bangla layouts declare the
// reciprocal alternates.
import type { Metadata } from "next";

export const EN_PAGES = [
  { href: "/en/gold-price", label: "Gold Price", banglaHref: "/gold", accent: "amber", eyebrow: "BAJUS rate · updated daily", blurb: "Today's 22, 21 and 18 karat gold and silver price in Bangladesh, per gram and per bhori, with a value calculator." },
  { href: "/en/currency-converter", label: "Currency Converter", banglaHref: "/forex", accent: "sky", eyebrow: "USD · EUR · GBP · SAR · AED → BDT", blurb: "Convert dollars, euros, pounds, riyals and dirhams to Bangladeshi taka at today's mid-market rate." },
  { href: "/en/travel-guide", label: "Travel Guide", banglaHref: "/tourist-places", accent: "orange", eyebrow: "142 places · 64 districts", blurb: "Cox's Bazar, the Sundarbans, Sajek, Srimangal, Old Dhaka and 137 more verified places to visit." },
  { href: "/en/bangladesh-visa-guide", label: "Visa Guide", banglaHref: "/", accent: "violet", eyebrow: "Visa on arrival · entry rules", blurb: "Who can get a Bangladesh visa on arrival, the fee, documents to carry and how to apply in advance." },
  { href: "/en/prayer-times", label: "Prayer Times", banglaHref: "/prayer-times", accent: "emerald", eyebrow: "Dhaka & all 8 divisions", blurb: "Today's Fajr, Dhuhr, Asr, Maghrib and Isha times on the Islamic Foundation Bangladesh schedule." },
] as const;

export function enMetadata(opts: {
  title: string;
  description: string;
  path: string;
  banglaPath: string;
  keywords: string[];
}): Metadata {
  const url = `https://khujedekho.xyz${opts.path}`;
  return {
    title: opts.title,
    description: opts.description,
    keywords: opts.keywords,
    alternates: {
      canonical: url,
      languages: {
        en: url,
        "bn-BD": `https://khujedekho.xyz${opts.banglaPath}`,
        "x-default": `https://khujedekho.xyz${opts.banglaPath}`,
      },
    },
    openGraph: {
      title: `${opts.title} | KhujeDekho`,
      description: opts.description,
      url,
      siteName: "KhujeDekho",
      locale: "en_US",
      type: "website",
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: opts.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${opts.title} | KhujeDekho`,
      description: opts.description,
      images: ["/opengraph-image"],
    },
  };
}

export function enJsonLd(opts: {
  name: string;
  path: string;
  faqs: { q: string; a: string }[];
}) {
  const url = `https://khujedekho.xyz${opts.path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://khujedekho.xyz" },
          { "@type": "ListItem", position: 2, name: opts.name, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: opts.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}
