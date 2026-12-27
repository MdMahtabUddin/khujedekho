// app/forex/layout.tsx - SEO Layout for Live Forex Currency Rates Hub
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "আজকের ডলার ও বৈদেশিক মুদ্রার রেট (USD, SAR, AED, EUR)",
  description:
    "আজকের মার্কিন ডলার (USD), সৌদি রিয়াল (SAR), দুবাই দিরহাম (AED), ইউরো ও মালয়েশিয়ান রিঙ্গিতের ব্যাংক, ২.৫% রেমিট্যান্স ও কার্ব মার্কেট লাইভ রেট।",
  keywords: [
    "আজকের ডলারের দাম",
    "dollar rate in bangladesh today",
    "সৌদি রিয়াল আজকের রেট",
    "saudi riyal rate in bd today",
    "দুবাই দিরহাম রেট আজকের",
    "মালয়েশিয়ান রিঙ্গিত আজকের রেট",
    "বাংলাদেশ ব্যাংক মানি এক্সচেঞ্জ রেট",
    "কার্ব মার্কেট ডলার রেট",
    "প্রবাসী রেমিট্যান্স রেট আজকে",
    "ইউরো রেট বাংলাদেশ",
    "khujedekho forex",
  ],
  alternates: {
    canonical: "https://khujedekho.xyz/forex",
    languages: {
      "bn-BD": "https://khujedekho.xyz/forex",
      en: "https://khujedekho.xyz/en/currency-converter",
      "x-default": "https://khujedekho.xyz/forex",
    },
  },
  openGraph: {
    title: "আজকের ডলার, রিয়াল, দিরহাম ও প্রবাসী রেমিট্যান্স লাইভ রেট | KhujeDekho",
    description: "ডলার, রিয়াল, দিরহাম ও ইউরোর আজকের লাইভ ব্যাংক, রেমিট্যান্স প্রণোদনা ও খোলাবাজার রেট।",
    url: "https://khujedekho.xyz/forex",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Bangladesh Forex & Remittance Rates - KhujeDekho",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "আজকের ডলার ও প্রবাসী রেমিট্যান্স লাইভ রেট | KhujeDekho",
    description: "আজকের ডলার, রিয়াল ও দিরহামের লাইভ ব্যাংক ও খোলাবাজার রেট।",
    images: ["/opengraph-image"],
  },
};

const forexJsonLd = {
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
          "name": "বৈদেশিক মুদ্রা ও কারেন্সি রেট",
          "item": "https://khujedekho.xyz/forex",
        },
      ],
    },
    {
      "@type": "Service",
      "name": "বাংলাদেশ বৈদেশিক মুদ্রা লাইভ রেট মনিটর",
      "serviceType": "Foreign Exchange Currency Rate Tracking",
      "provider": {
        "@type": "Organization",
        "name": "KhujeDekho",
        "url": "https://khujedekho.xyz",
      },
      "areaServed": "Bangladesh",
      "description": "মার্কিন ডলার, ইউরো, সৌদি রিয়াল ও কুয়েতি দিনারের অফিশিয়াল ব্যাংক ও কার্ব মার্কেট রেট।",
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "আজকের ১ মার্কিন ডলারের (USD) ক্রয়-বিক্রয় রেট কত টাকা?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "বাংলাদেশ ব্যাংক ও বাণিজ্যিক ব্যাংকের রেট অনুযায়ী প্রতি ডলার প্রায় ১২০-১২২ টাকা এবং মানি এক্সচেঞ্জ বা কার্ব মার্কেটে ১২২-১২৪ টাকার মধ্যে লেনদেন হয়।",
          },
        },
        {
          "@type": "Question",
          "name": "সৌদি রিয়াল (SAR) ও ইউএই দিরহামের (AED) আজকের রেট কত?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "প্রবাসীদের রেমিট্যান্স প্রেরণে ১ সৌদি রিয়াল প্রায় ৩২.৫০-৩৩.০০ টাকা এবং ১ ইউএই দিরহাম প্রায় ৩৩.২০-৩৩.৭০ টাকা পাওয়া যায়।",
          },
        },
      ],
    },
  ],
};

export default function ForexLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(forexJsonLd) }}
      />
      {children}
    </>
  );
}
