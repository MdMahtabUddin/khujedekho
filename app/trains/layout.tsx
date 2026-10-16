// app/trains/layout.tsx - SEO Layout for Bangladesh Railway Train Hub
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "বাংলাদেশ রেলওয়ে ট্রেন শিডিউল, লাইভ লোকেশন ও টিকিট প্রাপ্যতা",
  description:
    "বাংলাদেশ রেলওয়ের সকল আন্তঃনগর ও মেইল ট্রেনের রিয়েল-টাইম সময়সূচি, ভাড়ার তালিকা, ট্রেনের লাইভ রানিং স্ট্যাটাস এবং অনলাইন ট্রেনের টিকিট প্রাপ্যতা ও অগ্রিম বুকিং নির্দেশিকা।",
  keywords: [
    "বাংলাদেশ রেলওয়ে ট্রেন শিডিউল",
    "Bangladesh railway train schedule",
    "অনলাইন ট্রেন টিকিট",
    "train ticket online bd",
    "ট্রেন লাইভ ট্র্যাকিং",
    "train live tracking bd",
    "ঢাকা টু কক্সবাজার ট্রেন",
    "cox's bazar express schedule",
    "পর্যটক এক্সপ্রেস",
    "সুবর্ণ এক্সপ্রেস সময়সূচী",
    "সোনার বাংলা এক্সপ্রেস",
    "ঢাকা টু চট্টগ্রাম ট্রেনের সময়সূচী",
    "ঢাকা টু সিলেট ট্রেন",
    "পারাবত এক্সপ্রেস",
    "কমলাপুর রেলওয়ে স্টেশন",
    "রেলসেবা টিকিট অ্যাপ",
    "ট্রেন ভাড়া তালিকা ২০২৬",
    "বাংলাদেশ রেলওয়ে হেল্পলাইন ১৩১",
  ],
  alternates: {
    canonical: "https://khujedekho.vercel.app/trains",
  },
  openGraph: {
    title: "বাংলাদেশ রেলওয়ে ট্রেন শিডিউল ও লাইভ ট্র্যাকিং | KhujeDekho",
    description:
      "সকল আন্তঃনগর ট্রেনের সময়সূচি, টিকিট প্রাপ্যতা, ভাড়ার চার্ট ও লাইভ ট্রেন রানিং স্ট্যাটাস।",
    url: "https://khujedekho.vercel.app/trains",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "বাংলাদেশ রেলওয়ে ট্রেন শিডিউল ও টিকিট | KhujeDekho",
    description: "ট্রেনের সময়সূচি, লাইভ লোকেশন ও টিকিট প্রাপ্যতা জেনে নিন।",
  },
};

const trainJsonLd = {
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
          "name": "ট্রেন সার্ভিস ও টিকিট",
          "item": "https://khujedekho.vercel.app/trains",
        },
      ],
    },
    {
      "@type": "CivicService",
      "name": "বাংলাদেশ রেলওয়ে সেবা ও ট্রেন ট্র্যাকিং",
      "serviceType": "Public Railway Transit Information",
      "provider": {
        "@type": "Organization",
        "name": "KhujeDekho",
        "url": "https://khujedekho.vercel.app",
      },
      "areaServed": "Bangladesh",
      "description": "সকল আন্তঃনগর ট্রেনের রিয়েল-টাইম সময়সূচি, ভাড়ার তালিকা ও টিকিট প্রাপ্যতা",
    },
  ],
};

export default function TrainsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(trainJsonLd) }}
      />
      {children}
    </>
  );
}
