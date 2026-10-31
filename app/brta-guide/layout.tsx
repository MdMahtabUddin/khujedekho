// app/brta-guide/layout.tsx - SEO Layout for BRTA Driving License, Fees & Traffic Signs
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "বিআরটিএ ড্রাইভিং লাইসেন্স করার নিয়ম, সরকারি ফি ও ট্রাফিক সাইন গাইড",
  description:
    "অনলাইনে বিআরটিএ লার্নার ড্রাইভিং লাইসেন্স (bsp.brta.gov.bd) আবেদন, স্মার্ট কার্ড লাইসেন্স সরকারি ফি (অপেশাদার ৳৫,১৫১ ও পেশাদার ৳৩,০৮৭), লিখিত ও ব্যবহারিক পরীক্ষার প্রস্তুতি, ট্রাফিক সাইন এবং মোটরসাইকেল ও প্রাইভেট কার রেজিস্ট্রেশন ফি চার্ট।",
  keywords: [
    "বিআরটিএ ড্রাইভিং লাইসেন্স",
    "brta driving license fees bangladesh",
    "লার্নার ড্রাইভিং লাইসেন্স করার নিয়ম",
    "bsp brta gov bd",
    "স্মার্ট কার্ড ড্রাইভিং লাইসেন্স",
    "মোটরসাইকেল রেজিস্ট্রেশন ফি",
    "বাইক ট্যাক্স টোকেন ফি",
    "ট্রাফিক সাইন ও নিয়মাবলী",
    "brta dl checker",
    "ড্রাইভিং লাইসেন্স পরীক্ষা প্রস্তুতি",
    "বিআরটিএ হেল্পলাইন ১৬১০৭",
  ],
  alternates: {
    canonical: "https://khujedekho.vercel.app/brta-guide",
  },
  openGraph: {
    title: "বিআরটিএ ড্রাইভিং লাইসেন্স, ফি ও ট্রাফিক সাইন | KhujeDekho",
    description: "অনলাইনে লার্নার আবেদন, স্মার্ট কার্ড ফি, ট্রাফিক সাইন এবং বিআরটিএ সার্কেল অফিস নির্দেশিকা।",
    url: "https://khujedekho.vercel.app/brta-guide",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "বিআরটিএ ড্রাইভিং লাইসেন্স গাইড | KhujeDekho",
    description: "দালাল ছাড়া সরাসরি বিএসপি পোর্টালে লার্নার ও স্মার্ট কার্ড ড্রাইভিং লাইসেন্স পাওয়ার সঠিক নিয়ম।",
  },
};

const brtaJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "হোম",
          "item": "https://khujedekho.vercel.app",
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "বিআরটিএ ড্রাইভিং লাইসেন্স ও ফি হাব",
          "item": "https://khujedekho.vercel.app/brta-guide",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "বর্তমানে অপেশাদার স্মার্ট কার্ড ড্রাইভিং লাইসেন্সের সরকারি ফি কত?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "বিআরটিএ নির্ধারিত অপেশাদার ১০ বছর মেয়াদি স্মার্ট কার্ড ড্রাইভিং লাইসেন্সের মোট সরকারি ফি ৫,১৫১ (পাঁচ হাজার একশত একান্ন) টাকা (ভ্যাটসহ)।",
          },
        },
        {
          "@type": "Question",
          "name": "অনলাইনে লার্নার ড্রাইভিং লাইসেন্স পেতে কত সময় লাগে?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "বিআরটিএ সার্ভিস পোর্টাল (bsp.brta.gov.bd)-এ এনআইডি ও মেডিকেল সার্টিফিকেট আপলোড করে ফি পরিশোধ করলে সাথে সাথেই অনলাইন থেকে লার্নার কার্ড প্রিন্ট নেওয়া যায়।",
          },
        },
      ],
    },
  ],
};

export default function BrtaGuideLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(brtaJsonLd) }}
      />
      {children}
    </>
  );
}
