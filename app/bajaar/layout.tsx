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
    canonical: "https://khujedekho.xyz/bajaar",
  },
  openGraph: {
    title: "আজকের কাঁচাবাজারের দরদাম তালিকা | KhujeDekho",
    description: "চাল, ডাল, তেল, পেঁয়াজ, মাংস ও শাকসবজির আজকের বাজারদর দেখে নিন।",
    url: "https://khujedekho.xyz/bajaar",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "আজকের কাঁচাবাজারের দরদাম তালিকা - KhujeDekho",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "আজকের কাঁচাবাজার দরদাম | KhujeDekho",
    description: "কাওরান বাজার ও ঢাকার নিত্যপণ্যের সরকারি ও খুচরা দরদাম।",
    images: ["/opengraph-image"],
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
          "item": "https://khujedekho.xyz",
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "কাঁচাবাজারের দরদাম",
          "item": "https://khujedekho.xyz/bajaar",
        },
      ],
    },
    {
      "@type": "Service",
      "name": "দৈনিক নিত্যপ্রয়োজনীয় কাঁচাবাজার দরদাম সেবা",
      "serviceType": "Daily Commodity Retail Price Index",
      "provider": {
        "@type": "Organization",
        "name": "KhujeDekho",
        "url": "https://khujedekho.xyz",
      },
      "areaServed": "Bangladesh",
      "description": "প্রতিদিনের চাল, তেল, সবজি, মাছ ও মাংসের পাইকারি ও খুচরা দরদাম",
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "আজকের কাঁচাবাজারের নিত্যপণ্যের সরকারি ও খুচরা দরদাম কীভাবে জানব?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "KhujeDekho-এর কাঁচাবাজার পেজে প্রতিদিন সকালে কৃষি বিপণন অধিদপ্তর ও কাওরান বাজারের পাইকারি ও খুচরা বাজারদরের ভিত্তিতে চাল, সয়াবিন তেল, মসুর ডাল, পেঁয়াজ, আলু ও শাকসবজির দরদাম নিয়মিত আপডেট করা হয়।",
          },
        },
        {
          "@type": "Question",
          "name": "আজকের ফার্মের ডিম ও ব্রয়লার মুরগির দরদাম কত?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "ঢাকার খুচরা বাজারে লাল ডিম প্রতি ডজন ১৪৫-১৫৫ টাকা (হালি ৫০-৫২ টাকা) এবং ব্রয়লার মুরগি প্রতি কেজি ১৮০-১৯৫ টাকার মধ্যে বেচাকেনা হয়।",
          },
        },
        {
          "@type": "Question",
          "name": "আজকের সয়াবিন তেল ও প্যাকেট চিনির বাজারদর কত?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "বোতলজাত সয়াবিন তেল প্রতি লিটার ১৬৫-১৭৫ টাকা এবং প্যাকেট চিনি প্রতি কেজি ১৩৫-১৪৫ টাকা। তবে টিসিবি ট্রাকে সয়াবিন তেল প্রতি লিটার ১০০ টাকা ও চিনি ৭০ টাকায় পাওয়া যায়।",
          },
        },
      ],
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
