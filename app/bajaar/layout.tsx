// app/bajaar/layout.tsx - SEO Layout for Daily Commodity Market Prices Hub
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "আজকের কাঁচাবাজারের সরকারি ও খুচরা দরদাম তালিকা ঢাকা ও বাংলাদেশ",
  description:
    "প্রতিদিনের চাল, মসুর ডাল, সয়াবিন তেল, পেঁয়াজ, আলু, ব্রয়লার মুরগি, গরুর মাংস, ডিম ও শাকসবজির সরকারি টিসিবি দরদাম বনাম ঢাকার কাওরান বাজার ও প্রধান কাঁচাবাজারের পাইকারি ও খুচরা মূল্য তালিকা।",
  keywords: [
    "আজকের কাঁচাবাজার দরদাম",
    "dhaka daily kitchen market price",
    "আজকের চালের দাম",
    "আজকের সয়াবিন তেল দাম",
    "ব্রয়লার মুরগির দাম আজ",
    "ডিমের হালি কত আজ",
    "গরুর মাংসের কেজি কত",
    "কাওরান বাজার পাইকারি দরদাম",
    "kawran bazar vegetable price today",
    "টিসিবি নিত্যপ্রয়োজনীয় পণ্যের মূল্য",
    "নিত্যপণ্যের আজকের বাজারদর",
  ],
  alternates: {
    canonical: "https://khujedekho.vercel.app/bajaar",
  },
  openGraph: {
    title: "আজকের কাঁচাবাজারের দরদাম তালিকা | KhujeDekho",
    description: "চাল, ডাল, তেল, পেঁয়াজ, মাংস ও শাকসবজির আজকের বাজারদর দেখে নিন।",
    url: "https://khujedekho.vercel.app/bajaar",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "আজকের কাঁচাবাজার দরদাম | KhujeDekho",
    description: "কাওরান বাজার ও ঢাকার নিত্যপণ্যের সরকারি ও খুচরা দরদাম।",
  },
};

const marketJsonLd = {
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
          "name": "কাঁচাবাজারের দরদাম",
          "item": "https://khujedekho.vercel.app/bajaar",
        },
      ],
    },
    {
      "@type": "CivicService",
      "name": "দৈনিক নিত্যপ্রয়োজনীয় কাঁচাবাজার দরদাম সেবা",
      "serviceType": "Daily Commodity Retail Price Index",
      "provider": {
        "@type": "Organization",
        "name": "KhujeDekho",
        "url": "https://khujedekho.vercel.app",
      },
      "areaServed": "Bangladesh",
      "description": "প্রতিদিনের চাল, তেল, সবজি, মাছ ও মাংসের পাইকারি ও খুচরা দরদাম",
    },
  ],
};

export default function BajaarLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(marketJsonLd) }}
      />
      {children}
    </>
  );
}
