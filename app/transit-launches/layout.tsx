// app/transit-launches/layout.tsx - SEO Layout for Sadarghat Launch & Ferry Hub
// Honesty: no live position/queue claims anywhere — the board is
// schedule-based (শিডিউলভিত্তিক) and fares are approximate. FAQPage
// schema below must match the visible FAQ in page.tsx.
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "সদরঘাট লঞ্চের সময়সূচি, কেবিন ভাড়া ও ফেরিঘাট তালিকা",
  description:
    "ঢাকা সদরঘাট থেকে বরিশাল, ভোলা, পটুয়াখালী, বরগুনা, চাঁদপুর ও ঝালকাঠি রুটের লঞ্চের শিডিউলভিত্তিক ছাড়ার সময়, আনুমানিক কেবিন ভাড়া ও বিআইডব্লিউটিসি ফেরিঘাটের রুট তালিকা।",
  keywords: [
    "সদরঘাট লঞ্চের সময়সূচী",
    "Sadarghat launch schedule",
    "ঢাকা টু বরিশাল লঞ্চ",
    "Dhaka to Barishal launch cabin fare",
    "পারাবত লঞ্চ কেবিন বুকিং",
    "সুন্দরবন লঞ্চ",
    "মানামী লঞ্চ",
    "কুয়াকাটা লঞ্চ টিকিট",
    "চাঁদপুর লঞ্চ সময়সূচী",
    "পাটুরিয়া দৌলতদিয়া ফেরি ঘাট",
    "Paturia Daulatdia ferry ghat",
    "শিমুলিয়া মাঝিকান্দি ফেরি",
    "বিআইডব্লিউটিএ হটলাইন ১৬১১৩",
    "BIWTA launch schedule",
    "লঞ্চ কেবিন ভাড়া তালিকা ২০২৬",
  ],
  alternates: {
    canonical: "https://khujedekho.xyz/transit-launches",
  },
  openGraph: {
    title: "সদরঘাট লঞ্চ সময়সূচি ও ফেরিঘাট তালিকা | KhujeDekho",
    description: "দক্ষিণাঞ্চলের লঞ্চের শিডিউলভিত্তিক ছাড়ার সময়, আনুমানিক কেবিন ভাড়া ও ফেরিঘাটের রুট।",
    url: "https://khujedekho.xyz/transit-launches",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "সদরঘাট লঞ্চ সময়সূচি ও ফেরিঘাট তালিকা - KhujeDekho",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "সদরঘাট লঞ্চের সময়সূচি ও ফেরিঘাট তালিকা | KhujeDekho",
    description: "লঞ্চের শিডিউলভিত্তিক সময়, আনুমানিক কেবিন ভাড়া ও ফেরিঘাট তালিকা।",
    images: ["/opengraph-image"],
  },
};

const launchJsonLd = {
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
          "name": "লঞ্চ ও ফেরি সময়সূচি",
          "item": "https://khujedekho.xyz/transit-launches",
        },
      ],
    },
    {
      "@type": "Service",
      "name": "নৌপথ লঞ্চ ও ফেরিঘাট তথ্য",
      "serviceType": "Waterway Launch Schedule & Ferry Ghat Information",
      "provider": {
        "@type": "Organization",
        "name": "KhujeDekho",
        "url": "https://khujedekho.xyz",
      },
      "areaServed": "Bangladesh",
      "description": "সদরঘাট ও দক্ষিণাঞ্চলের লঞ্চের শিডিউলভিত্তিক ছাড়ার সময়, আনুমানিক কেবিন ভাড়া এবং ফেরিঘাটের রুট তালিকা",
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "ঢাকা সদরঘাট থেকে বরিশাল ও ভোলার লঞ্চ কখন ছাড়ে?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "শিডিউল অনুযায়ী ঢাকা সদরঘাট থেকে প্রতিদিন সন্ধ্যা ৬টা থেকে রাত ৯টার মধ্যে বরিশাল, পটুয়াখালী, ভোলা ও বরগুনাগামী বেশিরভাগ লঞ্চ ছাড়ে। লঞ্চ রোটেশনে চলে — আজ কোনটি চলবে, তা ঘাটে বা অপারেটরে যাচাই করুন।",
          },
        },
        {
          "@type": "Question",
          "name": "লঞ্চের ডেক ও এসি কেবিনের ভাড়া কত?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "এই পেজের ভাড়া আনুমানিক: ঢাকা–বরিশাল রুটে ডেক সাধারণত ৩৫০–৪০০ টাকা, সিঙ্গেল এসি কেবিন ১,২০০–১,৫০০ টাকা, ডাবল এসি কেবিন ২,৪০০–২,৮০০ টাকা। প্রকৃত ভাড়া অপারেটরে যাচাই করুন।",
          },
        },
        {
          "@type": "Question",
          "name": "এই পেজে কি লঞ্চের লাইভ অবস্থান দেখা যায়?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "না। বাংলাদেশের লঞ্চের নির্ভরযোগ্য ফ্রি লাইভ (AIS) অবস্থান পাওয়া যায় না, তাই এই পেজে লাইভ অবস্থান, গতি বা অগ্রগতি দেখানো হয় না। এখানে শুধু শিডিউলভিত্তিক ছাড়ার সময় ও আনুমানিক পৌঁছানোর সময় দেওয়া আছে।",
          },
        },
        {
          "@type": "Question",
          "name": "ফেরিঘাটের গাড়ির লাইন বা অপেক্ষার সময় কীভাবে জানব?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "এই পেজে ফেরিঘাটের লাইভ কিউ দেখানো হয় না। যাত্রার আগে বিআইডব্লিউটিএ হটলাইন ১৬১১৩-এ কল করে ঘাটের সর্বশেষ অবস্থা ও চলাচল যাচাই করুন।",
          },
        },
      ],
    },
  ],
};

export default function LaunchesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(launchJsonLd) }}
      />
      {children}
    </>
  );
}
