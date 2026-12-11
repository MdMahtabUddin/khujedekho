// app/gov-services-police-services/layout.tsx - SEO Layout for Online GD, FIR & Police Clearance Guide
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "অনলাইন জিডি করার নিয়ম, মামলা ও পুলিশ ভেরিফিকেশন নির্দেশিকা বাংলাদেশ",
  description:
    "ঘরে বসে অনলাইনে জিডি (Online GD) করার নিয়ম, হারানো জিনিসের সাধারণ ডায়েরি, থানায় মামলা ও এফআইআর (FIR) দায়েরের নাগরিক অধিকার, এবং চাকরি বা পাসপোর্টের জন্য পুলিশ ক্লিয়ারেন্স সার্টিফিকেট ও ভেরিফিকেশন গাইড।",
  keywords: [
    "অনলাইন জিডি করার নিয়ম",
    "online gd bangladesh police",
    "থানায় জিডি করার নিয়ম",
    "online gd app download",
    "পাসপোর্ট হারানো জিডি",
    "এনআইডি হারানো জিডি",
    "মোবাইল হারানো জিডি",
    "মামলা বা এফআইআর করার নিয়ম",
    "fir registration bangladesh police",
    "পুলিশ ক্লিয়ারেন্স সার্টিফিকেট",
    "police clearance online application bd",
    "pcc police gov bd",
    "পুলিশ ভেরিফিকেশন প্রসেস",
    "সোনালী ব্যাংক পুলিশ ক্লিয়ারেন্স চালান কোড",
    "জাতীয় জরুরি পুলিশ সেবা ৯৯৯",
    "পুলিশ সাইবার ক্রাইম হেল্পলাইন",
  ],
  alternates: {
    canonical: "https://khujedekho.xyz/gov-services-police-services",
  },
  openGraph: {
    title: "অনলাইন জিডি, মামলা ও পুলিশ ভেরিফিকেশন গাইড | KhujeDekho",
    description: "ঘরে বসে ৩ মিনিটে অনলাইন জিডি, এফআইআর আইনি অধিকার ও পুলিশ ক্লিয়ারেন্স আবেদন পদ্ধতি।",
    url: "https://khujedekho.xyz/gov-services-police-services",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "অনলাইন জিডি, মামলা ও পুলিশ ভেরিফিকেশন গাইড - KhujeDekho",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "নাগরিক পুলিশ সেবা ও অনলাইন জিডি গাইড | KhujeDekho",
    description: "অনলাইন জিডি, মামলা ও পুলিশ ক্লিয়ারেন্স সংক্রান্ত সকল তথ্য ও আইনি পরামর্শ।",
    images: ["/opengraph-image"],
  },
};

const policeServicesJsonLd = {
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
          "name": "নাগরিক পুলিশ সেবা ও অনলাইন জিডি",
          "item": "https://khujedekho.xyz/gov-services-police-services",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "অনলাইনে ঘরে বসে কীভাবে জিডি (Online GD) করা যায়?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "বাংলাদেশ পুলিশের অফিসিয়াল পোর্টাল (gd.police.gov.bd) অথবা গুগল প্লে স্টোর থেকে 'Online GD' অ্যাপটি ডাউনলোড করে এনআইডি নম্বর ও জন্মতারিখ দিয়ে লাইভ সেলফি ভেরিফিকেশন করে ঘরে বসেই হারানো জিনিসের জিডি করা যায়।",
          },
        },
        {
          "@type": "Question",
          "name": "পুলিশ ক্লিয়ারেন্স সার্টিফিকেট পেতে কত টাকা সরকারি ফি লাগে?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "পুলিশ ক্লিয়ারেন্স সার্টিফিকেটের সরকারি ফি ৫০০ (পাঁচশত) টাকা। এটি সোনালী ব্যাংকের যেকোনো শাখায় অথবা ই-চালানের মাধ্যমে ১-২২০১-০০০১-২৬৮১ অর্থনৈতিক কোডে জমা দিতে হয়।",
          },
        },
        {
          "@type": "Question",
          "name": "থানা যদি মামলা বা এফআইআর নিতে অস্বীকৃতি জানায় তবে নাগরিকের কী করণীয়?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "থানা মামলা না নিলে সংশ্লিষ্ট পুলিশ সুপার (SP) বা মেট্রোপলিটন উপ-পুলিশ কমিশনার (DC) বরাবরে লিখিত অভিযোগ দেওয়া যায়। এছাড়া সরাসরি চিফ জুডিশিয়াল ম্যাজিস্ট্রেট অথবা মেট্রোপলিটন ম্যাজিস্ট্রেট আদালতে আইনজীবীর মাধ্যমে ফৌজদারি কার্যবিধির ২০০ ধারা অনুযায়ী সিআর মামলা দায়ের করা যায়।",
          },
        },
      ],
    },
  ],
};

export default function PoliceServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(policeServicesJsonLd) }}
      />
      {children}
    </>
  );
}
