// app/weather-aqi/layout.tsx - SEO Layout for Live Weather & Air Quality Index Hub
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ঢাকার লাইভ বায়ুমান সূচক (AQI) ও আবহাওয়া পূর্বাভাস",
  description:
    "ঢাকা ও বাংলাদেশের প্রধান শহরগুলোর রিয়েল-টাইম এয়ার কোয়ালিটি ইনডেক্স (AQI), বায়ু দূষণ মাত্রা (PM2.5), তাপমাত্রা, বৃষ্টির পূর্বাভাস ও স্বাস্থ্য সতর্কতা নির্দেশিকা।",
  keywords: [
    "ঢাকার লাইভ বায়ুমান সূচক",
    "Dhaka AQI live today",
    "ঢাকা এয়ার কোয়ালিটি ইনডেক্স",
    "dhaka air pollution level",
    "আজকের আবহাওয়া ঢাকা",
    "Bangladesh weather forecast",
    "ঢাকার তাপমাত্রা কত",
    "আজ কি বৃষ্টি হবে ঢাকা",
    "বায়ুদূষণ সতর্কতা নির্দেশিকা",
  ],
  alternates: {
    canonical: "https://khujedekho.xyz/weather-aqi",
  },
  openGraph: {
    title: "ঢাকার লাইভ বায়ুমান (AQI) ও আবহাওয়া | KhujeDekho",
    description: "ঢাকার লাইভ বাতাস দূষণ সূচক ও আবহাওয়ার সার্বক্ষণিক আপডেট।",
    url: "https://khujedekho.xyz/weather-aqi",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "ঢাকার লাইভ বায়ুমান (AQI) ও আবহাওয়া - KhujeDekho",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ঢাকার বায়ুমান সূচক ও আবহাওয়া | KhujeDekho",
    description: "রিয়েল-টাইম AQI এবং আবহাওয়ার পূর্বাভাস।",
    images: ["/opengraph-image"],
  },
};

const weatherJsonLd = {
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
          "name": "আবহাওয়া ও বায়ুমান",
          "item": "https://khujedekho.xyz/weather-aqi",
        },
      ],
    },
    {
      "@type": "Service",
      "name": "ঢাকা ও বাংলাদেশ আবহাওয়া ও বায়ুমান পর্যবেক্ষণ",
      "serviceType": "Air Quality & Weather Environmental Observation",
      "provider": {
        "@type": "Organization",
        "name": "KhujeDekho",
        "url": "https://khujedekho.xyz",
      },
      "areaServed": "Bangladesh",
      "description": "লাইভ এয়ার কোয়ালিটি ইনডেক্স (AQI) এবং তাপমাত্রা ও বৃষ্টি পূর্বাভাস",
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "ঢাকার আজকের বাতাসের মান (AQI) কত এবং তা কি স্বাস্থ্যকর?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "KhujeDekho-এর আবহাওয়া ও বায়ুমান পেজে প্রতি ঘণ্টায় ঢাকা শহরের লাইভ এয়ার কোয়ালিটি ইনডেক্স (AQI), পিএম ২.৫ (PM2.5) ঘনত্ব এবং স্বাস্থ্যঝুঁকির স্তর সরাসরি দেখানো হয়।",
          },
        },
        {
          "@type": "Question",
          "name": "বাতাসের মান 'অস্বাস্থ্যকর' বা 'ঝুঁকিপূর্ণ' হলে কী সতর্কতা নেওয়া উচিত?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "AQI ১৫০ বা তার বেশি হলে বাইরে বের হওয়ার সময় এন৯৫ (N95) মাস্ক পরিধান করা, বয়োবৃদ্ধ ও শিশুদের দীর্ঘক্ষণ খোলা বাতাসে না রাখা এবং ঘরের জানালা বন্ধ রাখার পরামর্শ দেওয়া হয়।",
          },
        },
      ],
    },
  ],
};

export default function WeatherAqiLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(weatherJsonLd) }}
      />
      {children}
    </>
  );
}
