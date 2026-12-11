// app/transit-launches/layout.tsx - SEO Layout for Sadarghat Launch & Ferry Hub
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "সদরঘাট লঞ্চের সময়সূচি, কেবিন ভাড়া ও ফেরিঘাট লাইভ কিউ",
  description:
    "ঢাকা সদরঘাট থেকে বরিশাল, ভোলা, পটুয়াখালী, বরগুনা, চাঁদপুর ও ঝালকাঠি রুটের বিলাসবহুল লঞ্চের সময়সূচি, কেবিন ভাড়ার তালিকা ও পাটুরিয়া-দৌলতদিয়া ফেরিঘাটের লাইভ ট্রাফিক জ্যাম মনিটর।",
  keywords: [
    "সদরঘাট লঞ্চের সময়সূচী",
    "Sadarghat launch schedule",
    "ঢাকা টু বরিশাল লঞ্চ",
    "Dhaka to Barishal launch cabin fare",
    "পারাবত লঞ্চ কেবিন বুকিং",
    "সুন্দরবন লঞ্চ",
    "মানামী লঞ্চ",
    "কুয়াকাটা লঞ্চ টিকিট",
    "চাঁদপুর লঞ্চ সময়সূচী",
    "পাটুরিয়া দৌলতদিয়া ফেরি ঘাট লাইভ",
    "Paturia Daulatdia ferry queue live",
    "শিমুলিয়া মাঝিকান্দি ফেরি",
    "বিআইডব্লিউটিএ হেল্পলাইন ১৬১১৮",
    "BIWTA launch schedule",
    "লঞ্চ কেবিন ভাড়া তালিকা ২০২৬",
  ],
  alternates: {
    canonical: "https://khujedekho.xyz/transit-launches",
  },
  openGraph: {
    title: "সদরঘাট লঞ্চ সময়সূচি ও ফেরিঘাট লাইভ ট্র্যাকার | KhujeDekho",
    description: "দক্ষিণাঞ্চলের সব লঞ্চের সময়সূচি, কেবিন ভাড়া ও ফেরিঘাটের গাড়ির লাইন রিয়েল-টাইম দেখুন।",
    url: "https://khujedekho.xyz/transit-launches",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "সদরঘাট লঞ্চ সময়সূচি ও ফেরিঘাট লাইভ ট্র্যাকার - KhujeDekho",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "সদরঘাট লঞ্চের সময়সূচি ও ফেরিঘাট লাইভ কিউ | KhujeDekho",
    description: "লঞ্চের সময়সূচি, কেবিন ভাড়া ও ফেরিঘাটের লাইভ স্ট্যাটাস।",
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
          "name": "লঞ্চ ও ফেরি ট্র্যাকার",
          "item": "https://khujedekho.xyz/transit-launches",
        },
      ],
    },
    {
      "@type": "Service",
      "name": "নৌপথ লঞ্চ সার্ভিস ও ফেরিঘাট ট্র্যাকিং",
      "serviceType": "Waterway Transit & Ferry Queue Information",
      "provider": {
        "@type": "Organization",
        "name": "KhujeDekho",
        "url": "https://khujedekho.xyz",
      },
      "areaServed": "Bangladesh",
      "description": "সদরঘাট ও দক্ষিণাঞ্চলের লঞ্চের রিয়েল-টাইম শিডিউল এবং ফেরিঘাট অপেক্ষার সময়",
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "ঢাকা সদরঘাট থেকে বরিশাল ও ভোলার লঞ্চ কখন ছাড়ে?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "ঢাকা সদরঘাট টার্মিনাল থেকে প্রতিদিন সন্ধ্যা ৬টা থেকে রাত ৯টা পর্যন্ত বরিশাল, পটুয়াখালী, ভোলা ও বরগুনাগামী বিলাসবহুল লঞ্চগুলো (যেমন মানামী, পারাবত, সুন্দরবন, সুরভী, সুরেশ্বরী ইত্যাদি) ছেড়ে যায়।",
          },
        },
        {
          "@type": "Question",
          "name": "লঞ্চের ডেক ও এসি কেবিনের ভাড়া কত?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "ঢাকা-বরিশাল রুটে সাধারণ ডেক ভাড়া ৩৫০-৪০০ টাকা, সিঙ্গেল এসি কেবিন ১২০০-১৫০০ টাকা, ডাবল এসি কেবিন ২৪০০-২৮০০ টাকা এবং ভিআইপি ফ্যামিলি স্যুট ৫০০০-৮০০০ টাকা।",
          },
        },
        {
          "@type": "Question",
          "name": "পাটুরিয়া-দৌলতদিয়া ও আরিচা ফেরিঘাটের গাড়ির লাইন লাইভ কীভাবে দেখব?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "KhujeDekho-এর লঞ্চ পেজে শিডিউলভিত্তিক আনুমানিক সময় ও কেবিন ভাড়া দেওয়া আছে; লঞ্চ রোটেশনে চলে, তাই আজকের চলাচল ঘাটে যাচাই করুন। বিআইডব্লিউটিএ হেল্পলাইন ১৬১১৩।",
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
