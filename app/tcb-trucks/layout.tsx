// app/tcb-trucks/layout.tsx - SEO Layout for TCB Truck Sale Locations Hub
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "টিসিবি ন্যায্যমূল্যের ট্রাক সেল আজকের লোকেশন ও পণ্য মূল্য তালিকা",
  description:
    "আজকের টিসিবি (TCB) ট্রাক সেল ঢাকা ও অন্যান্য শহরের সঠিক স্পট লোকেশন, লাইভ ট্রাক ট্র্যাকিং এবং সয়াবিন তেল, চিনি, মসুর ডাল, চাল ও পেঁয়াজের সরকারি ভর্তুকিমূল্য তালিকা।",
  keywords: [
    "টিসিবি ট্রাক সেল আজকের লোকেশন",
    "TCB truck sale location today dhaka",
    "আজকের টিসিবি পণ্যের দাম",
    "tcb oil price today",
    "টিসিবি সয়াবিন তেল দাম",
    "টিসিবি চিনি ডাল চাল মূল্য",
    "tcb open market sale points",
    "মিরপুর টিসিবি ট্রাক পয়েন্ট",
    "ফার্মগেট টিসিবি ট্রাক সেল",
    "উত্তরা টিসিবি সেল লোকেশন",
    "টিসিবি কার্ড ও সাধারণ ট্রাক সেল",
    "ট্রেডিং কর্পোরেশন অব বাংলাদেশ",
  ],
  alternates: {
    canonical: "https://khujedekho.vercel.app/tcb-trucks",
  },
  openGraph: {
    title: "টিসিবি ট্রাক সেল আজকের লোকেশন ও ন্যায্যমূল্য তালিকা | KhujeDekho",
    description: "আপনার নিকটস্থ টিসিবি ট্রাকের আজকের অবস্থান ও পণ্যের সরকারি মূল্য তালিকা জেনে নিন।",
    url: "https://khujedekho.vercel.app/tcb-trucks",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "টিসিবি ট্রাক সেল আজকের অবস্থান ও মূল্য | KhujeDekho",
    description: "টিসিবি ট্রাকের লোকেশন ও সয়াবিন তেল, চিনি, ডালের মূল্য তালিকা।",
  },
};

const tcbJsonLd = {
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
          "name": "টিসিবি ট্রাক সেল",
          "item": "https://khujedekho.vercel.app/tcb-trucks",
        },
      ],
    },
    {
      "@type": "GovernmentService",
      "name": "টিসিবি ন্যায্যমূল্য পণ্য বিতরণ সেবা",
      "serviceType": "Subsidized Food Grain & Essential Commodity Distribution",
      "provider": {
        "@type": "GovernmentOrganization",
        "name": "Trading Corporation of Bangladesh (TCB)",
        "url": "http://www.tcb.gov.bd",
      },
      "areaServed": "Bangladesh",
      "description": "টিসিবির ন্যায্যমূল্যের সয়াবিন তেল, চিনি, মসুর ডাল ও চাল বিক্রির স্পট লোকেশন",
    },
  ],
};

export default function TcbTrucksLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(tcbJsonLd) }}
      />
      {children}
    </>
  );
}
