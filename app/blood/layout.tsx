// app/blood/layout.tsx - SEO Layout for Blood Donation Hub (donor search, registration, emergency requests)
import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "রক্তদাতা খুঁজুন ও রক্ত দিন — ব্লাড ব্যাংক, ডোনার ও জরুরি রক্তের আবেদন | KhujeDekho",
  description:
    "ব্লাড গ্রুপ ও জেলা দিয়ে রক্তদাতা খুঁজুন, ডোনার হিসেবে রেজিস্টার করুন, জরুরি রক্তের আবেদন পোস্ট করুন। ব্লাড গ্রুপ সামঞ্জস্য চার্ট, রক্তদানের যোগ্যতা যাচাই এবং কোয়ান্টাম, রেড ক্রিসেন্ট, সন্ধানী ও বাঁধন ব্লাড ব্যাংকের হটলাইন।",
  keywords: [
    "রক্তদাতা খুঁজুন",
    "রক্ত দান বাংলাদেশ",
    "blood donor bangladesh",
    "blood bank dhaka",
    "জরুরি রক্তের প্রয়োজন",
    "O negative donor bangladesh",
    "ব্লাড গ্রুপ সামঞ্জস্য চার্ট",
    "রক্তদানের যোগ্যতা",
    "কোয়ান্টাম ব্লাড ব্যাংক ফোন নম্বর",
    "সন্ধানী ব্লাড ব্যাংক",
    "বাঁধন রক্তদান",
    "রেড ক্রিসেন্ট ব্লাড ব্যাংক",
  ],
  alternates: {
    canonical: "https://khujedekho.xyz/blood",
  },
  openGraph: {
    title: "রক্তদাতা খুঁজুন ও রক্ত দিন — জরুরি ব্লাড ব্যাংক ডিরেক্টরি | KhujeDekho",
    description:
      "গ্রুপ ও জেলা দিয়ে ডোনার সার্চ, ডোনার রেজিস্ট্রেশন, জরুরি রক্তের আবেদন, সামঞ্জস্য চার্ট ও যাচাইকৃত ব্লাড ব্যাংকের হটলাইন।",
    url: "https://khujedekho.xyz/blood",
    siteName: "KhujeDekho (খুঁজে দেখো)",
    locale: "bn_BD",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Blood Donation & Blood Bank Directory Bangladesh - KhujeDekho",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "রক্তদাতা খুঁজুন ও রক্ত দিন | KhujeDekho",
    description: "ডোনার সার্চ, জরুরি রক্তের আবেদন ও ব্লাড ব্যাংকের হটলাইন।",
    images: ["/opengraph-image"],
  },
};

const bloodJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "হোম (Home)",
          item: "https://khujedekho.xyz",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "রক্তদান ও ব্লাড ব্যাংক",
          item: "https://khujedekho.xyz/blood",
        },
      ],
    },
    {
      "@type": "Service",
      name: "বাংলাদেশ রক্তদাতা সার্চ ও জরুরি ব্লাড ব্যাংক নেটওয়ার্ক",
      serviceType: "Blood Donation & Bank Coordination Directory",
      provider: {
        "@type": "Organization",
        name: "KhujeDekho",
        url: "https://khujedekho.xyz",
      },
      areaServed: "Bangladesh",
      description: "ব্লাড গ্রুপ ও জেলা অনুযায়ী রক্তদাতা অনুসন্ধান, ডোনার রেজিস্ট্রেশন, জরুরি রক্তের আবেদন এবং অনুমোদিত ব্লাড ব্যাংকের সার্বক্ষণিক হটলাইন।",
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "কে রক্ত দিতে পারবেন?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "সাধারণ নির্দেশনা অনুযায়ী ১৮–৬৫ বছর বয়সী, কমপক্ষে ৫০ কেজি ওজনের সুস্থ ব্যক্তি রক্ত দিতে পারেন। চূড়ান্ত সিদ্ধান্ত ব্লাড ব্যাংক বা হাসপাতালের স্ক্রিনিংয়ের পরই হয়।",
          },
        },
        {
          "@type": "Question",
          name: "কতদিন পর আবার রক্ত দেওয়া যায়?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "সম্পূর্ণ রক্ত (whole blood) দেওয়ার পর সাধারণত কমপক্ষে ৩ মাস অপেক্ষা করা উচিত।",
          },
        },
        {
          "@type": "Question",
          name: "O- গ্রুপকে কেন সার্বজনীন দাতা বলা হয়?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "O- রক্তে A, B অ্যান্টিজেন ও Rh ফ্যাক্টর কোনোটিই থাকে না, তাই জরুরি অবস্থায় যেকোনো গ্রুপের রোগীকে O- রক্ত দেওয়া যায়। তবে O- ডোনার নিজে শুধু O- গ্রুপের কাছ থেকেই রক্ত নিতে পারেন।",
          },
        },
        {
          "@type": "Question",
          name: "AB+ গ্রুপ কেন সার্বজনীন গ্রহীতা?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "AB+ রক্তে সব অ্যান্টিজেন থাকায় এই গ্রুপের রোগী সব গ্রুপের কাছ থেকেই লাল রক্তকণিকা নিতে পারেন। তবে AB+ ডোনার শুধু AB+ রোগীকেই রক্ত দিতে পারেন।",
          },
        },
        {
          "@type": "Question",
          name: "নেগেটিভ গ্রুপের রক্ত পাওয়া কঠিন কেন?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "বাংলাদেশে নেগেটিভ গ্রুপ (যেমন O-, B-, AB-) ধারণকারী মানুষের সংখ্যা তুলনামূলক কম, তাই এই গ্রুপগুলোর চাহিদা মেটানো কঠিন হয়।",
          },
        },
      ],
    },
  ],
};

export default function BloodLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(bloodJsonLd) }}
      />
      {children}
    </>
  );
}
