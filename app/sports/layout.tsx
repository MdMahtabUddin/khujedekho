// app/sports/layout.tsx - SEO Layout for Bangladesh Live Sports Hub
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "বাংলাদেশ ক্রিকেট ও ফুটবল লাইভ স্কোর, সময়সূচি ও ম্যাচ সেন্টার | KhujeDekho",
  description:
    "বাংলাদেশ জাতীয় ক্রিকেট দলের লাইভ স্কোর, বিপিএল (BPL) সময়সূচি ও ফিক্সচার, বাংলাদেশ জাতীয় ফুটবল দল ও প্রিমিয়ার লিগ ম্যাচ রেজাল্ট ও পয়েন্ট টেবিল।",
  keywords: [
    "বাংলাদেশ ক্রিকেট লাইভ স্কোর",
    "Bangladesh cricket live score",
    "বিপিএল সময়সূচি ২০২৬",
    "BPL live schedule and fixtures",
    "বাংলাদেশ টাইগার্স ক্রিকেট ম্যাচ",
    "Bangladesh football live match",
    "বাংলাদেশ প্রিমিয়ার লিগ পয়েন্ট টেবিল",
    "Tigers live match updates",
    "মিরপুর শের-ই-বাংলা স্টেডিয়াম ম্যাচ",
  ],
  alternates: {
    canonical: "https://khujedekho.vercel.app/sports",
  },
  openGraph: {
    title: "বাংলাদেশ ক্রিকেট ও ফুটবল লাইভ স্পোর্টস হাব | KhujeDekho",
    description: "টাইগার্সদের লাইভ স্কোর, বিপিএল ও ফুটবল ম্যাচের রিয়েল-টাইম তথ্য ও ফিক্সচার।",
    url: "https://khujedekho.vercel.app/sports",
    type: "website",
    images: [
      {
        url: "/logo-app-icon.jpg",
        width: 1200,
        height: 1200,
        alt: "Bangladesh Live Sports Hub - KhujeDekho",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "বাংলাদেশ ক্রিকেট ও ফুটবল লাইভ স্কোর | KhujeDekho",
    description: "বিপিএল ও জাতীয় দলের লাইভ ক্রিকেট ও ফুটবল আপডেট।",
    images: ["/logo-app-icon.jpg"],
  },
};

const sportsJsonLd = {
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
          "name": "স্পোর্টস হাব",
          "item": "https://khujedekho.vercel.app/sports",
        },
      ],
    },
    {
      "@type": "SportsEvent",
      "name": "বাংলাদেশ জাতীয় ক্রিকেট ও ফুটবল লাইভ ম্যাচ সেন্টার",
      "description": "রিয়েল-টাইম বল-বাই-বল ক্রিকেট ধারাভাষ্য, বিপিএল ফিক্সচার ও ফুটবল স্কোরকার্ড।",
      "location": {
        "@type": "Place",
        "name": "Bangladesh",
      },
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "বাংলাদেশ ক্রিকেট ও বিপিএল (BPL) লাইভ ম্যাচ স্কোর কোথায় দেখা যাবে?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "KhujeDekho-এর স্পোর্টস হাব পেজে বাংলাদেশ জাতীয় দলের ওয়ানডে, টেস্ট, টি-টোয়েন্টি এবং বিপিএলের প্রতিটি ম্যাচের বল-বাই-বল লাইভ স্কোর, কমেন্ট্রি ও রিয়েল-টাইম আপডেট পাওয়া যায়।",
          },
        },
        {
          "@type": "Question",
          "name": "বাংলাদেশ প্রিমিয়ার লিগ ও আন্তর্জাতিক ফুটবল ফিক্সচার কীভাবে দেখব?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "স্পোর্টস হাব পেজে আসন্ন সকল ফুটবল ও ক্রিকেট ম্যাচের সময়সূচি, ভেন্যু ও রেজাল্ট এক নজরে ফিল্টার করে দেখা যায়।",
          },
        },
      ],
    },
  ],
};

export default function SportsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(sportsJsonLd) }}
      />
      {children}
    </>
  );
}
