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
    canonical: "https://khujedekho.xyz/tcb-trucks",
  },
  openGraph: {
    title: "টিসিবি ট্রাক সেল আজকের লোকেশন ও ন্যায্যমূল্য তালিকা | KhujeDekho",
    description: "আপনার নিকটস্থ টিসিবি ট্রাকের আজকের অবস্থান ও পণ্যের সরকারি মূল্য তালিকা জেনে নিন।",
    url: "https://khujedekho.xyz/tcb-trucks",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "টিসিবি ট্রাক সেল আজকের লোকেশন ও ন্যায্যমূল্য তালিকা - KhujeDekho",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "টিসিবি ট্রাক সেল আজকের অবস্থান ও মূল্য | KhujeDekho",
    description: "টিসিবি ট্রাকের লোকেশন ও সয়াবিন তেল, চিনি, ডালের মূল্য তালিকা।",
    images: ["/opengraph-image"],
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
          "item": "https://khujedekho.xyz",
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "টিসিবি ট্রাক সেল",
          "item": "https://khujedekho.xyz/tcb-trucks",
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
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "আজকের টিসিবি (TCB) ট্রাক সেল কোথায় বসবে?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "ঢাকা ও প্রধান প্রধান জেলা শহরের জনবহুল মোড়গুলোতে (যেমন মিরপুর ১০, ফার্মগেট, মতিঝিল, উত্তরা, কারওয়ান বাজার ইত্যাদি) প্রতিদিন সকাল ১০টা থেকে বিকেল ৫টা পর্যন্ত টিসিবি ট্রাকের মাধ্যমে পণ্য বিক্রি করা হয়। KhujeDekho তে আজকের সক্রিয় লোকেশন তালিকা দেখা যাবে।",
          },
        },
        {
          "@type": "Question",
          "name": "টিসিবির সয়াবিন তেল, চিনি, ডাল ও চালের সরকারি ভর্তুকি মূল্য কত?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "টিসিবিতে প্রতি লিটার সয়াবিন তেল ১০০ টাকা, মসুর ডাল প্রতি কেজি ৬০ টাকা, চাল প্রতি কেজি ৩০ টাকা এবং চিনি প্রতি কেজি ৭০ টাকায় ন্যায্যমূল্যে বিক্রি করা হয়।",
          },
        },
        {
          "@type": "Question",
          "name": "টিসিবি পণ্য কিনতে কি ফ্যামিলি কার্ড বাধ্যতামূলক?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "নির্ধারিত পয়েন্টগুলোতে ফ্যামিলি কার্ডধারীদের পাশাপাশি উন্মুক্ত ট্রাক সেলে সাধারণ ভোক্তারাও জাতীয় পরিচয়পত্রের সহায়তায় সরাসরি সারিতে দাঁড়িয়ে ভর্তুকিমূল্যে পণ্য সংগ্রহ করতে পারেন।",
          },
        },
      ],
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
