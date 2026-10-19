// app/tolls/layout.tsx - Comprehensive SEO Layout for Padma Bridge, Expressway & National Toll Plazas
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "পদ্মা সেতু, ঢাকা এলিভেটেড এক্সপ্রেসওয়ে ও জাতীয় টোল প্লাজার লাইভ কিউ ও টোল চার্ট ২০২৬ | KhujeDekho",
  description:
    "পদ্মা সেতু (মাওয়া ও জাজিরা প্লাজা), ঢাকা এলিভেটেড এক্সপ্রেসওয়ে র​্যাম্প, বঙ্গবন্ধু টানেল, যমুনা সেতু ও মেঘনা সেতুর লাইভ টোল কিউ, গাড়ির ক্যাটাগরিভিত্তিক অফিশিয়াল টোল ভাড়ার চার্ট এবং ফাস্ট্যাগ (FASTag/ETC) লেন নির্দেশিকা।",
  keywords: [
    "পদ্মা সেতু টোল চার্ট ২০২৬",
    "Padma Bridge toll rate chart",
    "ঢাকা এলিভেটেড এক্সপ্রেসওয়ে টোল র​্যাম্প",
    "Dhaka Elevated Expressway toll rate",
    "বঙ্গবন্ধু টানেল টোল চার্ট কর্ণফুলী",
    "Bangabandhu Tunnel toll rate",
    "যমুনা বঙ্গবন্ধু সেতু টোল চার্ট",
    "মেঘনা ও গোমতী সেতু টোল প্লাজা",
    "পায়রা সেতু লেবুখালী টোল",
    "কালনা মধুমতি সেতু টোল",
    "ফাস্ট্যাগ ইটিসি ইলেকট্রনিক টোল সিস্টেম",
    "ETC electronic toll collection bd",
    "সেতু টোল প্লাজা লাইভ ট্রাফিক কিউ",
    "সড়ক ও জনপথ অধিদপ্তর টোল হার",
    "RHD bridge toll rates bangladesh",
  ],
  alternates: {
    canonical: "https://khujedekho.vercel.app/tolls",
  },
  openGraph: {
    title: "পদ্মা সেতু ও এক্সপ্রেসওয়ে লাইভ টোল প্লাজা ও টোল চার্ট | KhujeDekho",
    description: "পদ্মা সেতু, এলিভেটেড এক্সপ্রেসওয়ে ও জাতীয় সেতুগুলোর লাইভ কিউ ও হালনাগাদ টোল তালিকা।",
    url: "https://khujedekho.vercel.app/tolls",
    type: "website",
    images: [
      {
        url: "/logo-app-icon.jpg",
        width: 1200,
        height: 1200,
        alt: "Bangladesh Bridge & Expressway Toll Rates - KhujeDekho",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "পদ্মা সেতু ও এক্সপ্রেসওয়ে টোল চার্ট | KhujeDekho",
    description: "জাতীয় সেতু ও এক্সপ্রেসওয়ের লাইভ টোল প্লাজা ও যানবাহনের ক্যাটাগরিভিত্তিক টোল রেট।",
    images: ["/logo-app-icon.jpg"],
  },
};

const tollsJsonLd = {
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
          "name": "সেতু ও এক্সপ্রেসওয়ে টোল প্লাজা",
          "item": "https://khujedekho.vercel.app/tolls",
        },
      ],
    },
    {
      "@type": "CivicService",
      "name": "বাংলাদেশ জাতীয় সেতু ও এক্সপ্রেসওয়ে টোল তথ্য সেবা",
      "serviceType": "Highway Toll Infrastructure & Rate Index",
      "provider": {
        "@type": "Organization",
        "name": "KhujeDekho",
        "url": "https://khujedekho.vercel.app",
      },
      "areaServed": "Bangladesh",
      "description": "পদ্মা সেতু, ঢাকা এলিভেটেড এক্সপ্রেসওয়ে, বঙ্গবন্ধু টানেল ও জাতীয় মহাসড়কের টোল ভাড়ার চার্ট ও লাইভ কিউ তথ্য।",
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "পদ্মা সেতুতে প্রাইভেট কার, মাইক্রোবাস ও বাসের টোল কত?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "পদ্মা সেতুতে প্রাইভেট কার ও জিপের টোল ৭৫০ টাকা, মাইক্রোবাস ১৩০০ টাকা, ছোট বাস (৩১ আসন পর্যন্ত) ১৪০০ টাকা, মাঝারি বাস ২০০০ টাকা এবং বড় আন্তঃজেলা বাস ২৪০০ টাকা।",
          },
        },
        {
          "@type": "Question",
          "name": "ঢাকা এলিভেটেড এক্সপ্রেসওয়েতে প্রাইভেট কার ও সিএনজির টোল কত?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "বিমানবন্দর থেকে ফার্মগেট/তেজগাঁও পর্যন্ত ক্যাটাগরি-১ (কার, ট্যাক্সি, জিপ, এসইউভি, মাইক্রোবাস ও ১৬ সিটের কম হালকা ট্রাক)-এর টোল ৮০ টাকা। এক্সপ্রেসওয়েতে সিএনজি অটোরিকশা ও মোটরসাইকেল চলাচল নিষিদ্ধ।",
          },
        },
        {
          "@type": "Question",
          "name": "কর্ণফুলী বঙ্গবন্ধু টানেলের টোল হার কত?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "বঙ্গবন্ধু শেখ মুজিবুর রহমান টানেলে প্রাইভেট কার ও জিপের টোল ২০০ টাকা, মাইক্রোবাস ২৫০ টাকা, ছোট বাস ৩০০ টাকা এবং বড় বাসের টোল ৪০০ টাকা।",
          },
        },
      ],
    },
  ],
};

export default function TollsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(tollsJsonLd) }}
      />
      {children}
    </>
  );
}
