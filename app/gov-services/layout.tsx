// app/gov-services/layout.tsx - Comprehensive SEO Layout for Government Citizen Services, Jobs, Education, Tax & Market
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "সরকারি চাকরির সার্কুলার, এসএসসি-এইচএসসি, টিকাদান, আয়কর, ইউটিলিটি বিল ও শেয়ার বাজার | KhujeDekho",
  description:
    "সরকারি চাকরির নতুন সার্কুলার ও আবেদনের লাইভ ডেডলাইন ট্র্যাকিং, এসএসসি ও এইচএসসি পরীক্ষার রুটিন ও ফলাফল, শিশু ও কিশোরীদের সরকারি ইপিআই টিকাদান শিডিউল, অনলাইন আয়কর রিটার্ন (e-Return) গাইডলাইন, বিদ্যুৎ-পানি-গ্যাস বিল পরিশোধ নির্দেশিকা এবং ডিএসই শেয়ার বাজার লাইভ সূচক।",
  keywords: [
    "সরকারি চাকরির সার্কুলার ২০২৬",
    "govt job circular bd live countdown",
    "বিসিএস পরীক্ষার ডেডলাইন",
    "প্রাথমিক শিক্ষক নিয়োগ সার্কুলার",
    "১০০ টাকা প্রাইজবন্ড ড্র রেজাল্ট",
    "bangladesh bank prize bond draw checker",
    "বিদ্যুৎ বিল ক্যালকুলেটর বিইআরসি",
    "electric bill slab calculator bd",
    "জমির মাপ ক্যালকুলেটর কাঠা শতক বিঘা",
    "যাকাত হিসাব ক্যালকুলেটর",
    "ঢাকা বিশ্ববিদ্যালয় ভর্তি ২০২৬",
    "মেডিকেল ভর্তি পরীক্ষা dgme",
    "গুচ্ছ ভর্তি পরীক্ষা gst",
    "এইচএসসি রেজাল্ট ২০২৬",
    "এসএসসি পরীক্ষার রুটিন",
    "EPI শিশু টিকাদান সময়সূচী",
    "এইচপিভি টিকা রেজিস্ট্রেশন vaxepi",
    "অনলাইন আয়কর রিটার্ন etaxnbr",
    "ভোক্তা অধিকার সংরক্ষণ অভিযোগ ১৫৩৩৭",
    "জাতীয় লিগ্যাল এইড ১৬৪৩০",
    "ঢাকা স্টক এক্সচেঞ্জ ডিএসই শেয়ার বাজার লাইভ",
    "DSE live share market index",
  ],
  alternates: {
    canonical: "https://khujedekho.vercel.app/gov-services",
  },
  openGraph: {
    title: "সরকারি চাকরি, প্রাইজবন্ড, শিক্ষা, বিদ্যুৎ বিল ও শেয়ার বাজার হাব | KhujeDekho",
    description: "চাকরির ডেডলাইন, প্রাইজবন্ড ড্র চেকার, বিশ্ববিদ্যালয় ভর্তি, বিদ্যুৎ বিল স্ল্যাব ক্যালকুলেটর ও শেয়ার বাজার লাইভ।",
    url: "https://khujedekho.vercel.app/gov-services",
    type: "website",
    images: [
      {
        url: "/logo-app-icon.jpg",
        width: 1200,
        height: 1200,
        alt: "Bangladesh Citizen Services & Pulse Hub - KhujeDekho",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "সরকারি চাকরি, শিক্ষা, টিকাদান ও শেয়ার বাজার | KhujeDekho",
    description: "নাগরিক সেবা, চাকরির ডেডলাইন, আয়কর ও শেয়ার বাজারের লাইভ নির্দেশিকা।",
    images: ["/logo-app-icon.jpg"],
  },
};

const govServicesJsonLd = {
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
          "name": "সরকারি নাগরিক সেবা ও লাইভ পালস",
          "item": "https://khujedekho.vercel.app/gov-services",
        },
      ],
    },
    {
      "@type": "GovernmentService",
      "name": "বাংলাদেশ নাগরিক সেবা, সরকারি চাকরি, শিক্ষা ও ইউটিলিটি গাইড",
      "serviceType": "Public Civic, Employment & Examination Information Network",
      "provider": {
        "@type": "Organization",
        "name": "KhujeDekho",
        "url": "https://khujedekho.vercel.app",
      },
      "areaServed": "Bangladesh",
      "description": "সরকারি চাকরির ডেডলাইন, এসএসসি ও এইচএসসি ফলাফল, টিকাদান কর্মসূচি, আয়কর রিটার্ন ও শেয়ার বাজার লাইভ মনিটর।",
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "সরকারি চাকরির আবেদনের শেষ সময়সীমা (Deadline) কীভাবে ট্র্যাক করব?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "KhujeDekho-এর সরকারি চাকরি পেজে বিসিএস, সরকারি ব্যাংক, প্রাথমিক শিক্ষক ও রেলওয়ের প্রতিটি সার্কুলারের বাকি দিন ও ঘণ্টার লাইভ কাউন্টডাউন এবং সরাসরি টেলিটক অনলাইন আবেদনের অফিশিয়াল লিংক পাওয়া যায়।",
          },
        },
        {
          "@type": "Question",
          "name": "অনলাইনে আয়কর রিটার্ন (e-Return) জমা দেওয়ার নিয়ম কী?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "জাতীয় রাজস্ব বোর্ডের etaxnbr.gov.bd পোর্টালে নিজের নামের বায়োমেট্রিক সিম ও এনআইডি দিয়ে সাইন ইন করে বার্ষিক আয় ও সম্পদের হিসাব দিয়ে এক ক্লিকে বিনামূল্যে রিটার্ন জমা ও প্রত্যয়নপত্র ডাউনলোড করা যায়।",
          },
        },
        {
          "@type": "Question",
          "name": "শিশুদের সরকারি ইপিআই টিকা কোন কোন বয়সে দিতে হয়?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "শিশুর জন্মের পরপরই বিসিজি, ৬, ১০ ও ১৪ সপ্তাহে পেন্টাভ্যালেন্ট ও পোলিও ড্রপ, এবং ৯ মাস ও ১৫ মাসে হাম-রুবেলা (MR) টিকা সরকারি স্বাস্থ্যকেন্দ্রে সম্পূর্ণ বিনামূল্যে দেওয়া হয়।",
          },
        },
        {
          "@type": "Question",
          "name": "ঢাকা স্টক এক্সচেঞ্জের (DSE) লেনদেনের সময় কখন?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "রবিবার থেকে বৃহস্পতিবার সকাল ১০:০০ টা থেকে দুপুর ২:২০ টা পর্যন্ত ঢাকা স্টক এক্সচেঞ্জে শেয়ার লেনদেন চলে। শুক্রবার ও শনিবার বাজার বন্ধ থাকে।",
          },
        },
        {
          "@type": "Question",
          "name": "১০০ টাকা প্রাইজবন্ড ড্র ফলাফল কীভাবে অনলাইনে যাচাই করা যায়?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "KhujeDekho-এর প্রাইজবন্ড ড্র চেকারে নিজের ৭ ডিজিটের বন্ড নম্বর লিখলেই তাৎক্ষণিকভাবে সর্বশেষ ১১৭তম ড্র সহ পূর্ববর্তী ড্র-সমূহের ১ম (৬ লাখ), ২য় (৩.২৫ লাখ), ৩য়, ৪র্থ ও ৫ম বিজয়ী তালিকার সাথে স্বয়ংক্রিয়ভাবে মিলিয়ে ফলাফল দেখা যায়।",
          },
        },
        {
          "@type": "Question",
          "name": "বাংলাদেশে আবাসিক বিদ্যুৎ বিলের ধাপ বা স্ল্যাব কীভাবে হিসাব করা হয়?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "বিইআরসি ট্যারিফ অনুযায়ী বিদ্যুৎ বিল ৬টি ধাপে হিসাব হয়—১-৭৫ ইউনিট (৪.৮৫ ৳), ৭৬-২০০ ইউনিট (৬.৬৩ ৳), ২০১-৩০০ ইউনিট (৬.৯৫ ৳), ৩০১-৪০০ ইউনিট (৭.৩৪ ৳), ৪০১-৬০০ ইউনিট (১১.৫১ ৳) এবং ৬০০+ ইউনিট (১৩.২৬ ৳)। সাথে প্রতি মাসে ৪২ টাকা ডিমান্ড চার্জ এবং ৫% ভ্যাট যোগ হয়।",
          },
        },
      ],
    },
  ],
};

export default function GovServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(govServicesJsonLd) }}
      />
      {children}
    </>
  );
}
