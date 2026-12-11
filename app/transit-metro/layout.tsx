// app/transit-metro/layout.tsx - SEO Layout for Dhaka Metro Rail (MRT Line-6) Hub
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ঢাকা মেট্রোরেল (MRT Line-6) সময়সূচি, স্টেশন তালিকা ও ভাড়া চার্ট",
  description:
    "উত্তরা উত্তর থেকে মতিঝিল পর্যন্ত ঢাকা মেট্রোরেল এমআরটি লাইন-৬ ট্রেনের প্রথম ও শেষ ট্রেনের সময়সূচি, প্রতিটি স্টেশনের ভাড়ার তালিকা, শুক্রবারের সময়সূচি ও এমআরটি/র‍্যাপিড পাস রিচার্জ নির্দেশিকা।",
  keywords: [
    "ঢাকা মেট্রোরেল সময়সূচী",
    "Dhaka metro rail MRT 6 schedule",
    "মেট্রোরেল ভাড়া তালিকা ২০২৬",
    "metro rail fare chart dhaka",
    "উত্তরা টু মতিঝিল মেট্রোরেল",
    "এমআরটি পাস রিচার্জ",
    "MRT pass recharge online",
    "র‍্যাপিড পাস রিচার্জ",
    "মেট্রোরেল শুক্রবারে বন্ধ কি না",
    "মেট্রোরেল স্টেশন তালিকা",
    "মিরপুর ১০ মেট্রোরেল স্টেশন",
    "ফার্মগেট মেট্রোরেল স্টেশন",
    "ঢাকা ম্যাস ট্রTransit কোম্পানি ডিএমটিসিএল",
  ],
  alternates: {
    canonical: "https://khujedekho.xyz/transit-metro",
  },
  openGraph: {
    title: "ঢাকা মেট্রোরেল (MRT Line-6) সময়সূচি ও ভাড়া | KhujeDekho",
    description: "উত্তরা-মতিঝিল মেট্রোরেলের সময়সূচি, ট্রেনের ব্যবধান ও স্টেশনভিত্তিক ভাড়া চার্ট।",
    url: "https://khujedekho.xyz/transit-metro",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "ঢাকা মেট্রোরেল (MRT Line-6) সময়সূচি ও ভাড়া - KhujeDekho",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ঢাকা মেট্রোরেল সময়সূচি ও স্টেশন গাইড | KhujeDekho",
    description: "মেট্রোরেল ট্রেনের সময়, ভাড়া ও রিচার্জ তথ্য।",
    images: ["/opengraph-image"],
  },
};

const metroJsonLd = {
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
          "name": "ঢাকা মেট্রোরেল",
          "item": "https://khujedekho.xyz/transit-metro",
        },
      ],
    },
    {
      "@type": "Service",
      "name": "ঢাকা মেট্রোরেল এমআরটি লাইন-৬ সেবা",
      "serviceType": "Mass Rapid Transit Subway Information",
      "provider": {
        "@type": "Organization",
        "name": "Dhaka Mass Transit Company Limited (DMTCL)",
        "url": "http://www.dmtcl.gov.bd",
      },
      "areaServed": "Dhaka, Bangladesh",
      "description": "উত্তরা উত্তর থেকে মতিঝিল পর্যন্ত মেট্রোরেল সময়সূচি ও ভাড়া তালিকা",
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "ঢাকা মেট্রোরেলের প্রথম ও শেষ ট্রেন কখন ছাড়ে?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "শনিবার থেকে বৃহস্পতিবার সকাল ৭টা ১০ মিনিটে উত্তরা উত্তর থেকে মতিঝিলের প্রথম ট্রেন ছাড়ে এবং রাত ৯টা ৪০ মিনিটে মতিঝিল থেকে শেষ ট্রেন ছাড়ে। পিক আওয়ারে প্রতি ৮ মিনিট ও অফ-পিক আওয়ারে প্রতি ১০-১২ মিনিট পরপর ট্রেন ছাড়ে।",
          },
        },
        {
          "@type": "Question",
          "name": "উত্তরা উত্তর থেকে মতিঝিল পর্যন্ত মেট্রোরেলের ভাড়া কত?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "মেট্রোরেলে সর্বনিম্ন ভাড়া ২০ টাকা (যেকোনো এক স্টেশন)। উত্তরা উত্তর থেকে মতিঝিল পর্যন্ত সম্পূর্ণ যাত্রার ভাড়া ১০০ টাকা। এমআরটি পাস বা র‍্যাপিড পাস ব্যবহার করলে প্রতি যাত্রায় ১০% ছাড় পাওয়া যায়।",
          },
        },
        {
          "@type": "Question",
          "name": "মেট্রোরেল কি শুক্রবারে চলাচল করে?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "হ্যাঁ, শুক্রবারের পরিবর্তিত সময়সূচি অনুযায়ী দুপুর ৩টা ৩০ মিনিট থেকে রাত ৯টা পর্যন্ত উত্তরা উত্তর থেকে মতিঝিল রুটে ট্রেন নিয়মিত চলাচল করে।",
          },
        },
      ],
    },
  ],
};

export default function MetroLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(metroJsonLd) }}
      />
      {children}
    </>
  );
}
