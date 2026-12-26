// app/add-business/layout.tsx - SEO Layout for Add Business Directory Listing
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "আপনার দোকান বা প্রতিষ্ঠান যুক্ত করুন",
  description:
    "আপনার দোকান, ফার্মেসি, ক্লিনিক, রেস্টুরেন্ট বা জরুরি সেবাকে KhujeDekho ডিরেক্টরিতে সম্পূর্ণ বিনামূল্যে যুক্ত করুন। ক্রেতাদের কাছে সঠিক সময়ে আপনার সঠিক ঠিকানা পৌঁছে দিন।",
  keywords: [
    "দোকান যুক্ত করুন",
    "ফ্রি বিজনেস লিস্টিং বাংলাদেশ",
    "Add business Dhaka",
    "ব্যবসা রেজিস্ট্রেশন",
    "KhujeDekho directory listing",
  ],
  alternates: {
    canonical: "https://khujedekho.xyz/add-business",
  },
  openGraph: {
    title: "আপনার প্রতিষ্ঠান যুক্ত করুন | KhujeDekho",
    description: "KhujeDekho প্ল্যাটফর্মে বিনামূল্যে আপনার ব্যবসা বা সেবা তালিকাভুক্ত করুন।",
    url: "https://khujedekho.xyz/add-business",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "আপনার প্রতিষ্ঠান যুক্ত করুন - KhujeDekho",
      },
    ],
  },
};

const addBizJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "হোম (Home)", "item": "https://khujedekho.xyz" },
    { "@type": "ListItem", "position": 2, "name": "প্রতিষ্ঠান যুক্ত করুন", "item": "https://khujedekho.xyz/add-business" },
  ],
};

export default function AddBusinessLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(addBizJsonLd) }}
      />
      {children}
    </>
  );
}
