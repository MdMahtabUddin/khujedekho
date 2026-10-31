// app/peoples-choice/layout.tsx - SEO Layout for People's Choice City Awards
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "জনতার রায় — শহরের সেরা প্রতিষ্ঠান নির্বাচন ও ফলাফল | People's Choice Awards",
  description:
    "ঢাকার সেরা কাচ্চি বিরিয়ানি, নির্ভরযোগ্য জরুরি হাসপাতাল, শীর্ষ শপিং মল, জনপ্রিয় ক্যাফে, বিশ্ববিদ্যালয় ও কুরিয়ার সার্ভিসে ভোট দিন। স্বচ্ছ ও লাইভ নাগরিক ভোটের ফলাফল।",
  keywords: [
    "জনতার রায়",
    "শহরের সেরা প্রতিষ্ঠান",
    "সেরা কাচ্চি ঢাকা",
    "সেরা হাসপাতাল ভোট",
    "সেরা শপিং মল বাংলাদেশ",
    "সেরা কফি শপ ঢাকা",
    "People's choice Dhaka Bangladesh",
    "KhujeDekho polls",
    "লাইভ নাগরিক ভোট",
  ],
  alternates: {
    canonical: "https://khujedekho.vercel.app/peoples-choice",
  },
  openGraph: {
    title: "জনতার রায় — শহরের সেরা প্রতিষ্ঠান নির্বাচন | KhujeDekho",
    description: "নাগরিকদের সরাসরি ভোটে শহরের সেরা প্রতিষ্ঠান ও সেবার লাইভ ফলাফল।",
    url: "https://khujedekho.vercel.app/peoples-choice",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "জনতার রায়: শহরের সেরা | KhujeDekho",
    description: "স্বচ্ছ নাগরিক পোল ও লাইভ ভোটের ফলাফল।",
  },
};

const pollJsonLd = {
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
          "name": "জনতার রায়: শহরের সেরা",
          "item": "https://khujedekho.vercel.app/peoples-choice",
        },
      ],
    },
    {
      "@type": "ItemList",
      "name": "জনতার রায় — শহরের সেরা প্রতিষ্ঠান নির্বাচন",
      "description": "নাগরিক ভোটে নির্বাচিত শহরের সেরা হাসপাতাল, রেস্তোরাঁ, শপিং মল, ক্যাফে ও সেবামূলক প্রতিষ্ঠান।",
      "url": "https://khujedekho.vercel.app/peoples-choice",
    },
  ],
};

export default function PeoplesChoiceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pollJsonLd) }}
      />
      {children}
    </>
  );
}
