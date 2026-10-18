// app/gas-water/layout.tsx - SEO Layout for Bangladesh Gas & WASA Water Live Portal
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ঢাকা ওয়াসা পানি সরবরাহ ও তিতাস গ্যাস লাইভ পোর্টাল | KhujeDekho",
  description:
    "ঢাকা ওয়াসা (DWASA) মোডস জোন ১-১০ পানি সরবরাহ পরিস্থিতি, পানির গাড়ি (Bowser) অনলাইন বুকিং ১৬১৬২, তিতাস গ্যাস লো-প্রেশার এলাকা মনিটর ও অভিযোগ হটলাইন ১৬৪৯৬ এবং বিইআরসি সরকারি এলপিজি সিলিন্ডার মূল্য তালিকা।",
  keywords: [
    "ঢাকা ওয়াসা পানি সরবরাহ",
    "Dhaka WASA water supply MODS zone",
    "ওয়াসা পানির গাড়ি বুকিং",
    "WASA water bowzer helpline 16162",
    "তিতাস গ্যাস অভিযোগ হটলাইন ১৬৪৯৬",
    "Titas gas low pressure complaints",
    "গ্যাস লো প্রেশার আজকের আপডেট",
    "বিইআরসি এলপিজি সিলিন্ডার দাম ২০২৬",
    "BERC LPG cylinder price bd",
    "ঢাকা ওয়াসা বিল পরিশোধ",
    "তিতাস গ্যাস বিল ক্যালকুলেটর",
    "ওয়াসা গভীর নলকূপ পাম্প স্ট্যাটাস",
    "মিরপুর ওয়াসা জোন ৪",
    "উত্তরা ওয়াসা জোন ৯",
    "ধানমন্ডি ওয়াসা জোন ৩",
  ],
  alternates: {
    canonical: "https://khujedekho.vercel.app/gas-water",
  },
  openGraph: {
    title: "ঢাকা ওয়াসা পানি ও তিতাস গ্যাস লাইভ সেবা পোর্টাল | KhujeDekho",
    description: "ঢাকা ওয়াসার মোডস জোনভিত্তিক পানি পরিস্থিতি, জরুরি পানির গাড়ি বুকিং ও তিতাস গ্যাস মনিটর।",
    url: "https://khujedekho.vercel.app/gas-water",
    type: "website",
    images: [
      {
        url: "/logo-app-icon.jpg",
        width: 1200,
        height: 1200,
        alt: "WASA Water & Titas Gas Live Portal - KhujeDekho",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ঢাকা ওয়াসা পানি ও তিতাস গ্যাস লাইভ ট্র্যাকার | KhujeDekho",
    description: "ওয়াসার পানির গাড়ি, অভিযোগ হটলাইন ও তিতাস গ্যাস লাইভ আপডেট।",
    images: ["/logo-app-icon.jpg"],
  },
};

const gasWaterJsonLd = {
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
          "name": "ওয়াসা পানি ও তিতাস গ্যাস পোর্টাল",
          "item": "https://khujedekho.vercel.app/gas-water",
        },
      ],
    },
    {
      "@type": "CivicService",
      "name": "ঢাকা ওয়াসা ও তিতাস গ্যাস নাগরিক সেবা ট্র্যাকার",
      "serviceType": "Public Utility Services (Water & Gas)",
      "provider": {
        "@type": "Organization",
        "name": "KhujeDekho",
        "url": "https://khujedekho.vercel.app",
      },
      "areaServed": "Dhaka, Bangladesh",
      "description": "ঢাকা ওয়াসা মোডস জোন মনিটরিং, জরুরি পানির গাড়ি কল সেন্টার এবং তিতাস গ্যাস সরবরাহ পরিস্থিতি।",
    },
  ],
};

export default function GasWaterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(gasWaterJsonLd) }}
      />
      {children}
    </>
  );
}
