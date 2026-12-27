// app/gold/layout.tsx - SEO Layout & Rich FAQ/Breadcrumb Schema for BAJUS Live Gold & Silver Rates Hub
import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "আজকের স্বর্ণের দাম বাংলাদেশ (BAJUS ২২, ২১ ও ১৮ ক্যারেট)",
  description:
    "বাজুস (BAJUS) নির্ধারিত আজকের ২২, ২১ ও ১৮ ক্যারেট স্বর্ণ ও রূপার প্রতি ভরি ও গ্রামের লাইভ বাজারদর, স্পট গোল্ড রেট ও ভ্যাট-মজুরি গহনা ক্যালকুলেটর।",
  keywords: [
    "আজকের স্বর্ণের দাম",
    "আজকে স্বর্ণের ভরি কত টাকা",
    "gold price in bangladesh today",
    "bajus gold price today",
    "২২ ক্যারেট স্বর্ণের দাম কত",
    "২১ ক্যারেট স্বর্ণের দাম",
    "১৮ ক্যারেট স্বর্ণের দাম",
    "বাজুস স্বর্ণের দাম ২০২৬",
    "স্বর্ণের ভরি ক্যালকুলেটর",
    "আজকের রূপার দাম কত",
    "khujedekho gold rate",
  ],
  alternates: {
    canonical: "https://khujedekho.xyz/gold",
    languages: {
      "bn-BD": "https://khujedekho.xyz/gold",
      en: "https://khujedekho.xyz/en/gold-price",
      "x-default": "https://khujedekho.xyz/gold",
    },
  },
  openGraph: {
    title: "আজকের স্বর্ণের দাম (BAJUS ২২, ২১ ও ১৮ ক্যারেট লাইভ রেট) | KhujeDekho",
    description:
      "বাজুস নির্ধারিত আজকের ২২, ২১ ও ১৮ ক্যারেট স্বর্ণ ও রূপার ভরি ও গ্রাম প্রতি লাইভ বাজারদর এবং গহনা ক্যালকুলেটর।",
    url: "https://khujedekho.xyz/gold",
    siteName: "KhujeDekho (খুঁজে দেখো)",
    locale: "bn_BD",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "BAJUS Live Gold & Silver Price Today - KhujeDekho",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "আজকের স্বর্ণের দাম (BAJUS লাইভ রেট ও ক্যালকুলেটর) | KhujeDekho",
    description:
      "২২, ২১ ও ১৮ ক্যারেট স্বর্ণের আজকের ভরি ও গ্রাম প্রতি লাইভ বাজারদর।",
    images: ["/opengraph-image"],
  },
};

const goldJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "হোম (Home)",
          item: "https://khujedekho.xyz",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "আজকের স্বর্ণের দাম (BAJUS)",
          item: "https://khujedekho.xyz/gold",
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "১ ভরি স্বর্ণে কত গ্রাম, আনা ও রতি হয়?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "আন্তর্জাতিক মেট্রিক নিয়ম অনুযায়ী বাংলাদেশে ১ ভরি = ১১.৬৬৪ গ্রাম। প্রচলিত হিসাবে ১ ভরিতে ১৬ আনা এবং ৯৬ রতি হয় (১ আনা = ৬ রতি = ০.৭২৯ গ্রাম)।",
          },
        },
        {
          "@type": "Question",
          name: "২২ ক্যারেট ও ২১ ক্যারেট স্বর্ণের মূল পার্থক্য কী?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "২২ ক্যারেট স্বর্ণে ৯১.৬% খাঁটি স্বর্ণ থাকে, যা সবচেয়ে উজ্জ্বল ও জনপ্রিয় অলংকার মান। ২১ ক্যারেটে ৮৭.৫% খাঁটি স্বর্ণ থাকে এবং বাকি অংশ সংকর ধাতু মেশানো থাকায় এটি তুলনামূলক মজবুত ও পাথর বসানো গহনায় উপযোগী।",
          },
        },
        {
          "@type": "Question",
          name: "পুরাতন স্বর্ণ বিক্রি বা পরিবর্তনের নিয়ম কী?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "বাজুস (BAJUS) নীতিমালা অনুযায়ী হলমার্কযুক্ত স্বর্ণের অলংকার নগদ অর্থে বিক্রি করলে তৎকালীন বাজারমূল্য থেকে সর্বোচ্চ ১০% এবং পুরাতন গহনা বদলে নতুন গহনা নিলে ২০% বাদ দিয়ে মূল্য নির্ধারণ করা হয়।",
          },
        },
        {
          "@type": "Question",
          name: "আন্তর্জাতিক স্পট গোল্ড ও বাজুস রেটের সম্পর্ক কী?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "বৈশ্বিক বুলিয়ন মার্কেটে প্রতি ট্রয় আউন্স (XAU/USD) স্পট রেট এবং স্থানীয় বৈদেশিক মুদ্রার বিনিময় হারের ওপর ভিত্তি করে বাজুসের মূল্য নির্ধারণ কমিটি দেশের বাজারে স্বর্ণ ও রূপার দর সমন্বয় করে।",
          },
        },
      ],
    },
  ],
};

export default function GoldLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(goldJsonLd) }}
      />
      {children}
    </>
  );
}
