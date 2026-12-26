// app/house-rent/layout.tsx - Bangladesh House Rent Guide & Rental Listings SEO Layout
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "বাড়ি ভাড়া ডিরেক্টরি, মেস ও ফ্ল্যাট ভাড়া গাইড",
  description:
    "ঢাকা, চট্টগ্রামসহ দেশের প্রধান শহরের এলাকাভিত্তিক বাড়ি ভাড়া, ব্যাচেলর মেস, সাবলেট ও ফ্যামিলি ফ্ল্যাট ভাড়ার গড় তালিকা, ভাড়াটিয়া আইন ও ভেরিফিকেশন ফরম।",
  keywords: [
    "বাড়ি ভাড়া ঢাকা",
    "ফ্ল্যাট ভাড়া ঢাকা",
    "house rent dhaka",
    "মিরপুর বাড়ি ভাড়া",
    "উত্তরা ফ্ল্যাট ভাড়া",
    "ধানমন্ডি সাবলেট",
    "ব্যাচেলর মেস ঢাকা",
    "বাড়ি ভাড়া আইন বাংলাদেশ",
    "ভাড়াটিয়া তথ্য ফরম",
  ],
  alternates: {
    canonical: "https://khujedekho.xyz/house-rent",
  },
  openGraph: {
    title: "বাড়ি ভাড়া ডিরেক্টরি ও ফ্ল্যাট ভাড়া গাইড | KhujeDekho",
    description: "এলাকাভিত্তিক ফ্ল্যাট ও মেস ভাড়া, ভাড়ার চুক্তিপত্র ও ভাড়াটিয়া নীতিমালা।",
    url: "https://khujedekho.xyz/house-rent",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "বাড়ি ভাড়া ডিরেক্টরি ও ফ্ল্যাট ভাড়া গাইড - KhujeDekho",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "বাড়ি ভাড়া ও মেস ডিরেক্টরি | KhujeDekho",
    description: "ঢাকা ও বিভাগীয় শহরের এলাকাভিত্তিক ফ্ল্যাট ও বাড়ি ভাড়ার সঠিক তথ্য।",
    images: ["/opengraph-image"],
  },
};

const houseRentJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "হোম (Home)", "item": "https://khujedekho.xyz" },
        { "@type": "ListItem", "position": 2, "name": "বাড়ি ও ফ্ল্যাট ভাড়া ডিরেক্টরি", "item": "https://khujedekho.xyz/house-rent" },
      ],
    },
    {
      "@type": "Service",
      "name": "বাংলাদেশ বাড়ি ও ফ্ল্যাট ভাড়া গাইড ও এলাকাভিত্তিক রেট",
      "serviceType": "Residential Rental Directory & Tenant Information Guide",
      "provider": { "@type": "Organization", "name": "KhujeDekho", "url": "https://khujedekho.xyz" },
      "areaServed": "Bangladesh",
    },
  ],
};

export default function HouseRentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(houseRentJsonLd) }}
      />
      {children}
    </>
  );
}
