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
    canonical: "https://khujedekho.xyz/market-holidays",
  },
  openGraph: {
    title: "ঢাকার মার্কেট সাপ্তাহিক ছুটির দিন তালিকা | KhujeDekho",
    description: "যাওয়ার আগে দেখে নিন ঢাকার কোন শপিং মল ও মার্কেট আজ খোলা নাকি বন্ধ।",
    url: "https://khujedekho.xyz/market-holidays",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "ঢাকার মার্কেট সাপ্তাহিক ছুটির দিন তালিকা - KhujeDekho",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ঢাকার মার্কেট ছুটির তালিকা | KhujeDekho",
    description: "কোন মার্কেট কোন দিন বন্ধ — যাওয়ার আগে নিশ্চিত হোন।",
    images: ["/opengraph-image"],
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
          "item": "https://khujedekho.xyz",
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "মার্কেট ছুটির দিন",
          "item": "https://khujedekho.xyz/market-holidays",
        },
      ],
    },
    {
      "@type": "Service",
      "name": "ঢাকা শপিং মল ও মার্কেট সাপ্তাহিক ছুটি নির্দেশিকা",
      "serviceType": "Shopping Mall Operating Schedule & Weekly Closures",
      "provider": {
        "@type": "Organization",
        "name": "KhujeDekho",
        "url": "https://khujedekho.xyz",
      },
      "areaServed": "Dhaka, Bangladesh",
      "description": "ঢাকার সকল শপিং কমপ্লেক্স ও পাইকারি-খুচরা মার্কেটের সাপ্তাহিক ছুটির পূর্ণাঙ্গ তালিকা",
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "বসুন্ধরা সিটি শপিং মল কোন দিন বন্ধ থাকে?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "পান্থপথের বসুন্ধরা সিটি শপিং মল প্রতি বুধবার পূর্ণদিবস এবং বৃহস্পতিবার দুপুর ২টা পর্যন্ত অর্ধদিবস বন্ধ থাকে। বাকি দিনগুলোতে সকাল ১০টা থেকে রাত ৮টা পর্যন্ত খোলা থাকে।",
          },
        },
        {
          "@type": "Question",
          "name": "যমুনা ফিউচার পার্ক কোন দিন বন্ধ থাকে?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "কুড়িল প্রগতি সরণির যমুনা ফিউচার পার্ক প্রতি বুধবার পূর্ণদিবস বন্ধ থাকে এবং বৃহস্পতিবার দুপুর ২টা পর্যন্ত অর্ধদিবস বন্ধ থাকে। শুক্রবার থেকে মঙ্গলবার রাত ৯টা পর্যন্ত খোলা থাকে।",
          },
        },
        {
          "@type": "Question",
          "name": "ঢাকা নিউ মার্কেট, গাউছিয়া ও চন্দ্রিমা সুপার মার্কেট কোন দিন বন্ধ?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "নিউ মার্কেট, গাউছিয়া, চাঁদনী চক, ধানমন্ডি হকার্স ও চন্দ্রিমা সুপার মার্কেট প্রতি মঙ্গলবার পূর্ণদিবস এবং বুধবার দুপুর পর্যন্ত বন্ধ থাকে।",
          },
        },
        {
          "@type": "Question",
          "name": "ঢাকার বৃহত্তম কম্পিউটার মার্কেট কোনটি এবং কবে বন্ধ থাকে?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "আগারগাঁওয়ের বিসিএস কম্পিউটার সিটি (আইডিবি ভবন) প্রতি বুধবার পূর্ণদিবস বন্ধ এবং এলিফ্যান্ট রোডের মাল্টিপ্ল্যান সেন্টার প্রতি মঙ্গলবার পূর্ণদিবস বন্ধ থাকে।",
          },
        },
        {
          "@type": "Question",
          "name": "চকবাজার ও ইসলামপুর পাইকারি মার্কেট কোন দিন বন্ধ থাকে?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "পুরান ঢাকার চকবাজার ও ইসলামপুর কাপড়ের পাইকারি মার্কেট প্রতি শুক্রবার পূর্ণদিবস বন্ধ থাকে এবং শনিবার দুপুর পর্যন্ত আংশিক চালু থাকে।",
          },
        },
        {
          "@type": "Question",
          "name": "মিরপুর বেনারসি পল্লী কোন দিন বন্ধ থাকে?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "মিরপুর ১১ নম্বরের বেনারসি পল্লী প্রতি রবিবার পূর্ণদিবস এবং সোমবার দুপুর ২টা পর্যন্ত অর্ধদিবস বন্ধ থাকে।",
          },
        },
      ],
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
