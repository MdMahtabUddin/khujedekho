// app/electricity/layout.tsx - SEO Layout for Live Load Shedding & Power Outage Hub
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "লাইভ লোডশেডিং শিডিউল ও বিদ্যুৎ বিভ্রাট ট্র্যাকার ঢাকা ও বাংলাদেশ",
  description:
    "আজকের লাইভ লোডশেডিং শিডিউল ও বিদ্যুৎ বিভ্রাট এলাকাভিত্তিক মনিটর। ডিপিডিসি (DPDC), ডেসকো (DESCO), নেসকো (NESCO), ওজোপাডিকো ও বাংলাদেশ পল্লী বিদ্যুতায়ন বোর্ড (BREB) অফিশিয়াল অভিযোগ হেল্পলাইন।",
  keywords: [
    "লাইভ লোডশেডিং ঢাকা",
    "Dhaka live loadshedding schedule",
    "আজকের লোডশেডিং শিডিউল",
    "today loadshedding time dhaka",
    "ডিপিডিসি লোডশেডিং হটলাইন ১৬১১৬",
    "DPDC loadshedding schedule",
    "ডেসকো বিদ্যুৎ বিভ্রাট হটলাইন ১৬১২০",
    "DESCO power outage complaint",
    "নেসকো বিদ্যুৎ অভিযোগ",
    "NESCO helpline",
    "পল্লী বিদ্যুৎ অভিযোগ হটলাইন ১৬৬১৬",
    "BREB palli bidyut complaint",
    "বিদ্যুৎ অফিস ফোন নম্বর",
    "ধানমন্ডি লোডশেডিং",
    "মিরপুর বিদ্যুৎ বিভ্রাট",
    "উত্তরা লোডশেডিং সময়",
  ],
  alternates: {
    canonical: "https://khujedekho.xyz/electricity",
  },
  openGraph: {
    title: "লাইভ লোডশেডিং শিডিউল ও বিদ্যুৎ বিভ্রাট মনিটর | KhujeDekho",
    description: "আপনার এলাকায় আজ কখন লোডশেডিং হবে এবং বিদ্যুৎ বিভ্রাটের লাইভ স্ট্যাটাস দেখুন।",
    url: "https://khujedekho.xyz/electricity",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "লাইভ লোডশেডিং শিডিউল ও বিদ্যুৎ বিভ্রাট মনিটর - KhujeDekho",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "লাইভ লোডশেডিং ও বিদ্যুৎ বিভ্রাট ট্র্যাকার | KhujeDekho",
    description: "ডিপিডিসি, ডেসকো ও পল্লী বিদ্যুতের লাইভ লোডশেডিং ও অভিযোগ কেন্দ্র।",
    images: ["/opengraph-image"],
  },
};

const electricityJsonLd = {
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
          "name": "বিদ্যুৎ ও লোডশেডিং মনিটর",
          "item": "https://khujedekho.xyz/electricity",
        },
      ],
    },
    {
      "@type": "GovernmentService",
      "name": "বাংলাদেশ বিদ্যুৎ ও লোডশেডিং পর্যবেক্ষণ সেবা",
      "serviceType": "Public Utility Monitoring & Grievance Directory",
      "provider": {
        "@type": "Organization",
        "name": "KhujeDekho",
        "url": "https://khujedekho.xyz",
      },
      "areaServed": "Bangladesh",
      "description": "ডেসকো, ডিপিডিসি ও আরইবি গ্রাহকদের জন্য রিয়েল-টাইম লোডশেডিং শিডিউল ও হেল্পলাইন",
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "আমার এলাকায় আজ কখন লোডশেডিং হবে তা কীভাবে জানব?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "KhujeDekho-এর বিদ্যুৎ পেজে ডিপিডিসি (DPDC), ডেসকো (DESCO), নেসকো (NESCO) ও ওজোপাডিকো-র এলাকাভিত্তিক ফিডার ও সাবস্টেশনের আজকের শিডিউল এবং সম্ভাব্য লোডশেডিং সময়সূচি সরাসরি দেখা যায়।",
          },
        },
        {
          "@type": "Question",
          "name": "ডিপিডিসি (DPDC) ও ডেসকো (DESCO) বিদ্যুৎ জরুরি অভিযোগ নম্বর কত?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "ডেসকো গ্রাহকরা জরুরি প্রয়োজনে ১৬১২০ (16120) এবং ডিপিডিসি গ্রাহকরা ১৬১১৬ (16116) নম্বরে কল করে তাৎক্ষণিক বিদ্যুৎ বিভ্রাটের অভিযোগ জানাতে পারেন।",
          },
        },
        {
          "@type": "Question",
          "name": "বাংলাদেশ পল্লী বিদ্যুতায়ন বোর্ড (BREB) অভিযোগ হটলাইন কত?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "গ্রাম ও শহরতলির পল্লী বিদ্যুৎ সমিতির গ্রাহকরা সরাসরি ১৬৬১৬ (16616) ডায়াল করে ট্রান্সফরমার বিকল, তার ছিঁড়ে যাওয়া বা বিদ্যুৎ বিভ্রাটের জরুরি সেবা পেতে পারেন।",
          },
        },
      ],
    },
  ],
};

export default function ElectricityLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(electricityJsonLd) }}
      />
      {children}
    </>
  );
}
