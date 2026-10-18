// app/forex/layout.tsx - SEO Layout for Live Forex Currency Rates Hub
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ডলার ও বৈদেশিক মুদ্রার লাইভ বিনিময় হার ও কার্ব মার্কেট রেট | KhujeDekho",
  description:
    "বাংলাদেশ ব্যাংক ও মানি এক্সচেঞ্জ রেট অনুযায়ী মার্কিন ডলার (USD), ইউরো (EUR), সৌদি রিয়াল (SAR), ইউএই দিরহাম (AED), মালয়েশিয়ান রিঙ্গিত ও ব্রিটিশ পাউন্ডের অফিশিয়াল ও কার্ব মার্কেট লাইভ ক্রয়-বিক্রয় রেট।",
  keywords: [
    "আজকের ডলারের দাম",
    "dollar rate in bangladesh today",
    "সৌদি রিয়াল আজকের রেট",
    "saudi riyal rate in bd",
    "বাংলাদেশ ব্যাংক মানি এক্সচেঞ্জ রেট",
    "কার্ব মার্কেট ডলার রেট",
    "ইউরো রেট বাংলাদেশ",
    "আজকের টাকার মান",
  ],
  alternates: {
    canonical: "https://khujedekho.vercel.app/forex",
  },
  openGraph: {
    title: "ডলার ও বৈদেশিক মুদ্রার লাইভ রেট | KhujeDekho",
    description: "ডলার, রিয়াল, দিরহাম ও ইউরোর আজকের লাইভ কার্ব মার্কেট ও ব্যাংক রেট।",
    url: "https://khujedekho.vercel.app/forex",
    type: "website",
    images: [
      {
        url: "/logo-app-icon.jpg",
        width: 1200,
        height: 1200,
        alt: "Bangladesh Forex & Currency Rates - KhujeDekho",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ডলার ও বৈদেশিক মুদ্রার লাইভ রেট | KhujeDekho",
    description: "আজকের ডলার ও রিয়ালের লাইভ ব্যাংক ও খোলাবাজার রেট।",
    images: ["/logo-app-icon.jpg"],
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
          "item": "https://khujedekho.vercel.app",
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "বৈদেশিক মুদ্রা ও কারেন্সি রেট",
          "item": "https://khujedekho.vercel.app/forex",
        },
      ],
    },
    {
      "@type": "CivicService",
      "name": "বাংলাদেশ বৈদেশিক মুদ্রা লাইভ রেট মনিটর",
      "serviceType": "Foreign Exchange Currency Rate Tracking",
      "provider": {
        "@type": "Organization",
        "name": "KhujeDekho",
        "url": "https://khujedekho.vercel.app",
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
