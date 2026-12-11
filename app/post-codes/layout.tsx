// app/post-codes/layout.tsx - SEO Layout for Bangladesh Postal Codes Directory
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "বাংলাদেশ সকল জেলা ও থানার পোস্ট কোড ডিরেক্টরি ও ডাক মাশুল",
  description:
    "ঢাকা, চট্টগ্রাম, রাজশাহী, খুলনা, সিলেট সহ বাংলাদেশের ৬৪ জেলার সকল প্রধান পোস্ট অফিস ও থানার ৪ ডিজিটের পোস্ট কোড (Postal Codes) খুঁজুন। চিঠি, রেজিস্ট্রি ডাক ও জিইপি পার্সেল সরকারি ডাক মাশুল ক্যালকুলেটর।",
  keywords: [
    "পোস্ট কোড বাংলাদেশ",
    "bangladesh postal code list",
    "ঢাকা পোস্ট কোড",
    "dhaka postal code 1000",
    "চট্টগ্রাম পোস্ট কোড",
    "chittagong post code 4000",
    "ধানমন্ডি পোস্ট কোড ১২০৫",
    "গুলশান পোস্ট কোড ১২১২",
    "উত্তরা পোস্ট কোড ১২৩০",
    "বাংলাদেশ ডাক বিভাগ",
    "bangladesh post office parcel rates",
    "রেজিস্ট্রি ডাক খরচ",
    "ডাক মাশুল তালিকা",
  ],
  alternates: {
    canonical: "https://khujedekho.xyz/post-codes",
  },
  openGraph: {
    title: "বাংলাদেশ সকল জেলা পোস্ট কোড ডিরেক্টরি | KhujeDekho",
    description: "৬৪ জেলার সকল থানা ও পোস্ট অফিসের সঠিক পোস্ট কোড খুঁজুন এবং ১ ক্লিকে কপি করুন।",
    url: "https://khujedekho.xyz/post-codes",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "বাংলাদেশ সকল জেলা পোস্ট কোড ডিরেক্টরি - KhujeDekho",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "বাংলাদেশ পোস্ট কোড ডিরেক্টরি | KhujeDekho",
    description: "এনআইডি, পাসপোর্ট ও কুরিয়ার পার্সেলের সঠিক পোস্ট কোড ফাইন্ডার।",
    images: ["/opengraph-image"],
  },
};

const postCodesJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "হোম",
          "item": "https://khujedekho.xyz",
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "বাংলাদেশ পোস্ট কোড ডিরেক্টরি",
          "item": "https://khujedekho.xyz/post-codes",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "ঢাকা জিপিও এবং প্রধান প্রধান এলাকার পোস্ট কোড কত?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "ঢাকা জিপিও (প্রধান ডাকঘর)-এর পোস্ট কোড ১০০০ (1000)। এছাড়া ধানমন্ডি ১২০৫, মোহাম্মদপুর ১২০৭, গুলশান ১২১২, বনানী ১২১৩, মিরপুর ১২১৬ এবং উত্তরা ১২৩০।",
          },
        },
        {
          "@type": "Question",
          "name": "বাংলাদেশ ডাক বিভাগে সাধারণ চিঠি পাঠাতে কত টাকা লাগে?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "বাংলাদেশ ডাক বিভাগে ২০ গ্রাম পর্যন্ত ওজনের অভ্যন্তরীণ সাধারণ চিঠি পাঠাতে মাত্র ২.০০ (দুই) টাকার ডাকটিকিট প্রয়োজন হয়।",
          },
        },
      ],
    },
  ],
};

export default function PostCodesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(postCodesJsonLd) }}
      />
      {children}
    </>
  );
}
