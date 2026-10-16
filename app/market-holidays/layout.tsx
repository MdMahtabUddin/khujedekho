// app/market-holidays/layout.tsx - SEO Layout for Dhaka Market Weekly Holidays Hub
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ঢাকার মার্কেট ছুটির তালিকা — কোন মার্কেট কোন দিন বন্ধ",
  description:
    "নিউ মার্কেট, বসুন্ধরা সিটি, যমুনা ফিউচার পার্ক, গাউছিয়া, চাঁদনী চক, মৌচাক ও বায়তুল মোকাররম সহ ঢাকার কোন এলাকার মার্কেট কোন দিন পূর্ণদিবস ও কোন দিন অর্ধদিবস বন্ধ থাকে জেনে নিন। যাওয়ার আগে দেখে নিন।",
  keywords: [
    "ঢাকার মার্কেট ছুটির তালিকা",
    "Dhaka market off day list",
    "নিউ মার্কেট কোন দিন বন্ধ",
    "new market off day",
    "বসুন্ধরা সিটি ছুটির দিন",
    "bashundhara city weekly off day",
    "যমুনা ফিউচার পার্ক কোন দিন বন্ধ",
    "jamuna future park off day",
    "গাউছিয়া মার্কেট ছুটির দিন",
    "মৌচাক মার্কেট বন্ধের দিন",
    "মিরপুরের মার্কেট কোন দিন বন্ধ",
    "ধানমন্ডি মার্কেট ছুটির দিন",
    "উত্তরা মার্কেট কোন দিন বন্ধ",
  ],
  alternates: {
    canonical: "https://khujedekho.vercel.app/market-holidays",
  },
  openGraph: {
    title: "ঢাকার মার্কেট সাপ্তাহিক ছুটির দিন তালিকা | KhujeDekho",
    description: "যাওয়ার আগে দেখে নিন ঢাকার কোন শপিং মল ও মার্কেট আজ খোলা নাকি বন্ধ।",
    url: "https://khujedekho.vercel.app/market-holidays",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ঢাকার মার্কেট ছুটির তালিকা | KhujeDekho",
    description: "কোন মার্কেট কোন দিন বন্ধ — যাওয়ার আগে নিশ্চিত হোন।",
  },
};

const marketHolidaysJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "হোম (Home)",
          "item": "https://khujedekho.vercel.app",
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "মার্কেট ছুটির দিন",
          "item": "https://khujedekho.vercel.app/market-holidays",
        },
      ],
    },
    {
      "@type": "CivicService",
      "name": "ঢাকা শপিং মল ও মার্কেট সাপ্তাহিক ছুটি নির্দেশিকা",
      "serviceType": "Shopping Mall Operating Schedule & Weekly Closures",
      "provider": {
        "@type": "Organization",
        "name": "KhujeDekho",
        "url": "https://khujedekho.vercel.app",
      },
      "areaServed": "Dhaka, Bangladesh",
      "description": "ঢাকার সকল শপিং কমপ্লেক্স ও পাইকারি-খুচরা মার্কেটের সাপ্তাহিক ছুটির পূর্ণাঙ্গ তালিকা",
    },
  ],
};

export default function MarketHolidaysLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(marketHolidaysJsonLd) }}
      />
      {children}
    </>
  );
}
