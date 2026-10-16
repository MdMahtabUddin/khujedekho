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
    canonical: "https://khujedekho.vercel.app/electricity",
  },
  openGraph: {
    title: "লাইভ লোডশেডিং শিডিউল ও বিদ্যুৎ বিভ্রাট মনিটর | KhujeDekho",
    description: "আপনার এলাকায় আজ কখন লোডশেডিং হবে এবং বিদ্যুৎ বিভ্রাটের লাইভ স্ট্যাটাস দেখুন।",
    url: "https://khujedekho.vercel.app/electricity",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "লাইভ লোডশেডিং ও বিদ্যুৎ বিভ্রাট ট্র্যাকার | KhujeDekho",
    description: "ডিপিডিসি, ডেসকো ও পল্লী বিদ্যুতের লাইভ লোডশেডিং ও অভিযোগ কেন্দ্র।",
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
          "item": "https://khujedekho.vercel.app",
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "বিদ্যুৎ ও লোডশেডিং মনিটর",
          "item": "https://khujedekho.vercel.app/electricity",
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
        "url": "https://khujedekho.vercel.app",
      },
      "areaServed": "Bangladesh",
      "description": "ডেসকো, ডিপিডিসি ও আরইবি গ্রাহকদের জন্য রিয়েল-টাইম লোডশেডিং শিডিউল ও হেল্পলাইন",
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
