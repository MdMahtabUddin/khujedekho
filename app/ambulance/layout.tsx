// app/ambulance/layout.tsx - SEO Layout for Emergency Ambulance Services Hub
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "২৪ ঘণ্টা জরুরি অ্যাম্বুলেন্স সার্ভিস ও আইসিইউ অ্যাম্বুলেন্স হেল্পলাইন",
  description:
    "ঢাকা সহ সারাদেশে জরুরি এসি, নন-এসি, ফ্রিজার ও আইসিইউ (ICU) অ্যাম্বুলেন্স সার্ভিসের সরাসরি ফোন নম্বর ও তাৎক্ষণিক বুকিং হেল্পলাইন। জাতীয় জরুরি সেবা ৯৯৯।",
  keywords: [
    "জরুরি অ্যাম্বুলেন্স সার্ভিস ঢাকা",
    "Ambulance service Dhaka 24/7",
    "আইসিইউ অ্যাম্বুলেন্স ফোন নম্বর",
    "ICU ambulance bangladesh",
    "ফ্রিজার অ্যাম্বুলেন্স ঢাকা",
    "জরুরি অ্যাম্বুলেন্স ৯৯৯",
    "ধানমন্ডি অ্যাম্বুলেন্স সার্ভিস",
    "উত্তরা অ্যাম্বুলেন্স নম্বর",
    "মিরপুর অ্যাম্বুলেন্স সার্ভিস",
  ],
  alternates: {
    canonical: "https://khujedekho.vercel.app/ambulance",
  },
  openGraph: {
    title: "জরুরি অ্যাম্বুলেন্স সার্ভিস হেল্পলাইন | KhujeDekho",
    description: "২৪ ঘণ্টা আইসিইউ ও সাধারণ অ্যাম্বুলেন্স সেবা ফোন নম্বর।",
    url: "https://khujedekho.vercel.app/ambulance",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "জরুরি অ্যাম্বুলেন্স সার্ভিস ডিরেক্টরি | KhujeDekho",
    description: "আইসিইউ ও জরুরি অ্যাম্বুলেন্সের তাৎক্ষণিক ফোন নম্বর।",
  },
};

const ambulanceJsonLd = {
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
          "name": "জরুরি অ্যাম্বুলেন্স",
          "item": "https://khujedekho.vercel.app/ambulance",
        },
      ],
    },
    {
      "@type": "EmergencyService",
      "name": "বাংলাদেশ জরুরি অ্যাম্বুলেন্স ও পরিবহন সেবা",
      "serviceType": "Emergency Medical Transport & Ambulance Directory",
      "provider": {
        "@type": "Organization",
        "name": "KhujeDekho",
        "url": "https://khujedekho.vercel.app",
      },
      "telephone": "+880-999",
      "areaServed": "Bangladesh",
      "description": "সারাদেশে আইসিইউ ও জরুরি অ্যাম্বুলেন্সের হটলাইন ডিরেক্টরি",
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "ঢাকায় তাৎক্ষণিক জরুরি অ্যাম্বুলেন্স পেতে কোন নম্বরে যোগাযোগ করব?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "জাতীয় জরুরি হেল্পলাইন ৯৯৯ (999)-এ কল করে সরকারি অ্যাম্বুলেন্স পাওয়া যায়। এছাড়াও KhujeDekho ডিরেক্টরিতে প্রতিটি জোনভিত্তিক (ধানমন্ডি, মিরপুর, উত্তরা, গুলশান) ২৪ ঘণ্টা প্রাইভেট অ্যাম্বুলেন্সের ভেরিফায়েড নম্বর রয়েছে।",
          },
        },
        {
          "@type": "Question",
          "name": "আইসিইউ ও ভেন্টিলেটরযুক্ত অ্যাম্বুলেন্সের ভাড়া কেমন হয়?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "ঢাকা শহরের ভেতর লাইফ সাপোর্ট আইসিইউ অ্যাম্বুলেন্সের ভাড়া সাধারণত ৫০০০-৮০০০ টাকা এবং সাধারণ এসি অ্যাম্বুলেন্স ১৫০০-২৫০০ টাকার মধ্যে হয়ে থাকে।",
          },
        },
      ],
    },
  ],
};

export default function AmbulanceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ambulanceJsonLd) }}
      />
      {children}
    </>
  );
}
