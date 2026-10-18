// app/live-tracking/layout.tsx - SEO Layout for Central Live Transit & Civic Tracking Hub
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "বাংলাদেশ সেন্ট্রাল লাইভ ট্রানজিট ও ট্রাফিক রাডার | KhujeDekho",
  description:
    "মেট্রোরেল, আন্তঃনগর ট্রেন, দূরপাল্লার বাস, সদরঘাট লঞ্চ, জরুরি অ্যাম্বুলেন্স বহর, সিএনজি পাম্প রেশনিং এবং এক্সপ্রেসওয়ে টোল প্লাজার একীভূত রিয়েল-টাইম মনিটর ও লাইভ ট্র্যাকিং রাডার।",
  keywords: [
    "বাংলাদেশ লাইভ ট্র্যাকিং",
    "Bangladesh live transit radar",
    "ঢাকা লাইভ ট্রাফিক জ্যাম মনিটর",
    "মেট্রোরেল লাইভ অবস্থান",
    "ট্রেন রানিং স্ট্যাটাস",
    "দূরপাল্লার বাস হাইওয়ে ট্র্যাকিং",
    "সদরঘাট লঞ্চ লাইভ জিপিএস",
    "জরুরি অ্যাম্বুলেন্স বহর লাইভ",
    "সিএনজি পাম্প রেশনিং সময়সূচী",
    "পাটুরিয়া ফেরিঘাট লাইভ কিউ",
  ],
  alternates: {
    canonical: "https://khujedekho.vercel.app/live-tracking",
  },
  openGraph: {
    title: "বাংলাদেশ সেন্ট্রাল লাইভ ট্রানজিট ও নাগরিক ট্র্যাকার | KhujeDekho",
    description: "ট্রেন, বাস, লঞ্চ, মেট্রোরেল ও জরুরি সেবার কেন্দ্রীয় রিয়েল-টাইম ট্র্যাকিং হাব।",
    url: "https://khujedekho.vercel.app/live-tracking",
    type: "website",
    images: [
      {
        url: "/logo-app-icon.jpg",
        width: 1200,
        height: 1200,
        alt: "Central Live Transit Radar - KhujeDekho",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "বাংলাদেশ লাইভ ট্রানজিট ও নাগরিক রাডার | KhujeDekho",
    description: "সব বাহন ও নাগরিক সেবার কেন্দ্রীয় রিয়েল-টাইম লাইভ মনিটর।",
    images: ["/logo-app-icon.jpg"],
  },
};

const liveTrackingJsonLd = {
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
          "name": "সেন্ট্রাল লাইভ ট্র্যাকিং",
          "item": "https://khujedekho.vercel.app/live-tracking",
        },
      ],
    },
    {
      "@type": "CivicService",
      "name": "বাংলাদেশ সেন্ট্রাল লাইভ ট্রানজিট ও ট্রাফিক মনিটরিং নেটওয়ার্ক",
      "serviceType": "Public Live Transit Information Network",
      "provider": {
        "@type": "Organization",
        "name": "KhujeDekho",
        "url": "https://khujedekho.vercel.app",
      },
      "areaServed": "Bangladesh",
      "description": "সারাদেশের ট্রেন, বাস, লঞ্চ, মেট্রোরেল ও সিএনজি পাম্পের রিয়েল-টাইম সমন্বিত তথ্য প্ল্যাটফর্ম।",
    },
  ],
};

export default function LiveTrackingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(liveTrackingJsonLd) }}
      />
      {children}
    </>
  );
}
