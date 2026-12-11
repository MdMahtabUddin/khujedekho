// app/transit-flights/layout.tsx - SEO Layout for Bangladesh Flights & HSIA Airport Hub
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "হযরত শাহজালাল বিমানবন্দর শিডিউলভিত্তিক ফ্লাইট অ্যারাইভাল ও ডিপার্চার স্ট্যাটাস",
  description:
    "ঢাকা হযরত শাহজালাল আন্তর্জাতিক বিমানবন্দর (DAC), চট্টগ্রাম শাহ আমানত ও সিলেট ওসমানী বিমানবন্দরের শিডিউলভিত্তিক আন্তর্জাতিক ও অভ্যন্তরীণ ফ্লাইট শিডিউল, বিমান বাংলাদেশ, ইউএস-বাংলা ও এয়ার অ্যাস্ট্রা ফ্লাইট তথ্য।",
  keywords: [
    "হযরত শাহজালাল বিমানবন্দর ফ্লাইট শিডিউল",
    "Dhaka airport flight schedule live",
    "শাহজালাল বিমানবন্দর ফ্লাইট অ্যারাইভাল",
    "HSIA arrivals departures live",
    "বিমান বাংলাদেশ ফ্লাইট স্ট্যাটাস",
    "biman bangladesh flight schedule",
    "ইউএস বাংলা এয়ারলাইন্স টিকিট",
    "us bangla flight status",
    "এয়ার অ্যাস্ট্রা ফ্লাইট শিডিউল",
    "ঢাকা বিমানবন্দর হেল্পলাইন ১৩৬০০",
    "domestic flight ticket bangladesh",
    "চট্টগ্রাম বিমানবন্দর ফ্লাইট",
    "সিলেট বিমানবন্দর ফ্লাইট",
  ],
  alternates: {
    canonical: "https://khujedekho.xyz/transit-flights",
  },
  openGraph: {
    title: "ঢাকা বিমানবন্দর শিডিউলভিত্তিক ফ্লাইট স্ট্যাটাস | KhujeDekho",
    description: "শাহজালাল বিমানবন্দর ও অভ্যন্তরীণ ফ্লাইটের শিডিউলভিত্তিক অ্যারাইভাল ও ডিপার্চার গাইড।",
    url: "https://khujedekho.xyz/transit-flights",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "ঢাকা বিমানবন্দর শিডিউলভিত্তিক ফ্লাইট স্ট্যাটাস - KhujeDekho",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ঢাকা বিমানবন্দর শিডিউলভিত্তিক ফ্লাইট ও টিকিট | KhujeDekho",
    description: "শিডিউলভিত্তিক ফ্লাইট তথ্য, এয়ারলাইন্স শিডিউল ও বিমানবন্দর তথ্য।",
    images: ["/opengraph-image"],
  },
};

const flightJsonLd = {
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
          "name": "ফ্লাইট ও বিমানবন্দর",
          "item": "https://khujedekho.xyz/transit-flights",
        },
      ],
    },
    {
      "@type": "Service",
      "name": "বাংলাদেশ বিমানবন্দর ও ফ্লাইট তথ্য সেবা",
      "serviceType": "Airport Flight Schedule Information",
      "provider": {
        "@type": "Organization",
        "name": "KhujeDekho",
        "url": "https://khujedekho.xyz",
      },
      "areaServed": "Bangladesh",
      "description": "হযরত শাহজালাল ও অভ্যন্তরীণ বিমানবন্দরের শিডিউলভিত্তিক ফ্লাইট অ্যারাইভাল ও ডিপার্চার স্ট্যাটাস",
    },
  ],
};

export default function FlightsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(flightJsonLd) }}
      />
      {children}
    </>
  );
}
