// app/metro/layout.tsx - SEO Layout for Dhaka Metro Rail (MRT Line-6) Hub
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ঢাকা মেট্রোরেল (MRT Line-6) সময়সূচি, স্টেশন তালিকা ও ভাড়া চার্ট",
  description:
    "উত্তরা উত্তর থেকে মতিঝিল পর্যন্ত ঢাকা মেট্রোরেল এমআরটি লাইন-৬ ট্রেনের প্রথম ও শেষ ট্রেনের সময়সূচি, প্রতিটি স্টেশনের ভাড়ার তালিকা, শুক্রবারের সময়সূচি ও এমআরটি/র‍্যাপিড পাস রিচার্জ নির্দেশিকা।",
  keywords: [
    "ঢাকা মেট্রোরেল সময়সূচী",
    "Dhaka metro rail MRT 6 schedule",
    "মেট্রোরেল ভাড়া তালিকা ২০২৬",
    "metro rail fare chart dhaka",
    "উত্তরা টু মতিঝিল মেট্রোরেল",
    "এমআরটি পাস রিচার্জ",
    "MRT pass recharge online",
    "র‍্যাপিড পাস রিচার্জ",
    "মেট্রোরেল শুক্রবারে বন্ধ কি না",
    "মেট্রোরেল স্টেশন তালিকা",
    "মিরপুর ১০ মেট্রোরেল স্টেশন",
    "ফার্মগেট মেট্রোরেল স্টেশন",
    "ঢাকা ম্যাস ট্রTransit কোম্পানি ডিএমটিসিএল",
  ],
  alternates: {
    canonical: "https://khujedekho.vercel.app/metro",
  },
  openGraph: {
    title: "ঢাকা মেট্রোরেল (MRT Line-6) সময়সূচি ও ভাড়া | KhujeDekho",
    description: "উত্তরা-মতিঝিল মেট্রোরেলের সময়সূচি, ট্রেনের ব্যবধান ও স্টেশনভিত্তিক ভাড়া চার্ট।",
    url: "https://khujedekho.vercel.app/metro",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ঢাকা মেট্রোরেল সময়সূচি ও স্টেশন গাইড | KhujeDekho",
    description: "মেট্রোরেল ট্রেনের সময়, ভাড়া ও রিচার্জ তথ্য।",
  },
};

const metroJsonLd = {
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
          "name": "ঢাকা মেট্রোরেল",
          "item": "https://khujedekho.vercel.app/metro",
        },
      ],
    },
    {
      "@type": "CivicService",
      "name": "ঢাকা মেট্রোরেল এমআরটি লাইন-৬ সেবা",
      "serviceType": "Mass Rapid Transit Subway Information",
      "provider": {
        "@type": "Organization",
        "name": "Dhaka Mass Transit Company Limited (DMTCL)",
        "url": "http://www.dmtcl.gov.bd",
      },
      "areaServed": "Dhaka, Bangladesh",
      "description": "উত্তরা উত্তর থেকে মতিঝিল পর্যন্ত মেট্রোরেল সময়সূচি ও ভাড়া তালিকা",
    },
  ],
};

export default function MetroLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(metroJsonLd) }}
      />
      {children}
    </>
  );
}
