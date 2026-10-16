// app/launches/layout.tsx - SEO Layout for Sadarghat Launch & Ferry Hub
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
    canonical: "https://khujedekho.vercel.app/launches",
  },
  openGraph: {
    title: "সদরঘাট লঞ্চ সময়সূচি ও ফেরিঘাট লাইভ ট্র্যাকার | KhujeDekho",
    description: "দক্ষিণাঞ্চলের সব লঞ্চের সময়সূচি, কেবিন ভাড়া ও ফেরিঘাটের গাড়ির লাইন রিয়েল-টাইম দেখুন।",
    url: "https://khujedekho.vercel.app/launches",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "সদরঘাট লঞ্চের সময়সূচি ও ফেরিঘাট লাইভ কিউ | KhujeDekho",
    description: "লঞ্চের সময়সূচি, কেবিন ভাড়া ও ফেরিঘাটের লাইভ স্ট্যাটাস।",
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
          "item": "https://khujedekho.vercel.app",
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "লঞ্চ ও ফেরি ট্র্যাকার",
          "item": "https://khujedekho.vercel.app/launches",
        },
      ],
    },
    {
      "@type": "CivicService",
      "name": "নৌপথ লঞ্চ সার্ভিস ও ফেরিঘাট ট্র্যাকিং",
      "serviceType": "Waterway Transit & Ferry Queue Information",
      "provider": {
        "@type": "Organization",
        "name": "KhujeDekho",
        "url": "https://khujedekho.vercel.app",
      },
      "areaServed": "Bangladesh",
      "description": "সদরঘাট ও দক্ষিণাঞ্চলের লঞ্চের রিয়েল-টাইম শিডিউল এবং ফেরিঘাট অপেক্ষার সময়",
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
