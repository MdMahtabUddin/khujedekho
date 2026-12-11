// app/transit-buses/layout.tsx - SEO layout: Dhaka city buses & tourist-spot bus services
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ঢাকা সিটি বাস রুট, ভাড়া ও ভ্রমণ স্পটের বাস সার্ভিস",
  description:
    "ঢাকা সিটির সব লোকাল বাসের রুট, স্টপেজ ও বিআরটিএ সরকারি ভাড়া, শিক্ষার্থী হাফ পাসের তথ্য এবং কক্সবাজার, সাজেক, শ্রীমঙ্গলসহ শীর্ষ ভ্রমণ স্পটে যাওয়ার বাস অপারেটর, আনুমানিক ভাড়া ও ঢাকার বোর্ডিং পয়েন্ট।",
  keywords: [
    "ঢাকা লোকাল বাসের রুট ও স্টপেজ",
    "ঢাকা বাসের লাইভ ভাড়া ফাইন্ডার",
    "Dhaka city local bus routes",
    "শিক্ষার্থী হাফ পাস বাস ঢাকা",
    "ঢাকা চাকা এসি বাস রুট",
    "গুলশান চাকা বাস",
    "হাতিরঝিল চক্রাকার বাস",
    "বিকল্প অটো সার্ভিস মিরপুর মতিঝিল",
    "মিরপুর লিঙ্ক পরিবহন",
    "বিআরটিএ ঢাকা বাস ভাড়া চার্ট",
    "দূরপাল্লার বাস টিকিট ও কাউন্টার",
    "গ্রিন লাইন পরিবহন শিডিউল",
    "Green Line Paribahan schedule",
    "হানিফ এন্টারপ্রাইজ বাস",
    "Hanif Enterprise ticket counter",
    "সোহাগ পরিবহন ঢাকা কক্সবাজার",
    "Shohagh Paribahan",
    "শ্যামলী এন আর ট্রাভেলস",
    "Shyamoli NR Travels",
    "এনা ট্রান্সপোর্ট ঢাকা সিলেট",
    "Ena Transport Sylhet bus",
    "সেন্টমার্টিন ট্রাভেলস",
    "Saintmartin Travels Cox's Bazar",
    "লন্ডন এক্সপ্রেস টিকিট",
    "London Express bus",
    "দেশ ট্রাভেলস",
    "নাবিল পরিবহন",
    "তুবা লাইন",
    "ঢাকা টু কক্সবাজার বাস শিডিউল",
    "Dhaka to Cox's Bazar bus timing",
    "ঢাকা টু সিলেট বাস",
    "ঢাকা টু চট্টগ্রাম বাস",
    "ঢাকা টু রাজশাহী বাস",
    "বিআরটিএ বাস ভাড়া চার্ট ২০২৬",
    "BRTA intercity bus fare",
    "গাবতলী বাস টার্মিনাল",
    "মহাখালী বাস টার্মিনাল",
    "সায়েদাবাদ বাস টার্মিনাল",
  ],
  alternates: {
    canonical: "https://khujedekho.xyz/transit-buses",
  },
  openGraph: {
    title: "ঢাকা সিটি বাস রুট, ভাড়া ও ভ্রমণ স্পটের বাস সার্ভিস | KhujeDekho",
    description:
      "ঢাকা সিটির লোকাল বাস রুট ও বিআরটিএ ভাড়া, আর শীর্ষ ভ্রমণ স্পটে যাওয়ার বাস অপারেটর, আনুমানিক ভাড়া ও বোর্ডিং পয়েন্ট।",
    url: "https://khujedekho.xyz/transit-buses",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Dhaka City Buses & Tourist Spot Bus Services - KhujeDekho",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ঢাকা সিটি বাস রুট, ভাড়া ও ভ্রমণ স্পটের বাস সার্ভিস | KhujeDekho",
    description: "ঢাকা সিটি লোকাল বাস রুট ও ভাড়া এবং ভ্রমণ স্পটের বাস সার্ভিসের তথ্য।",
    images: ["/opengraph-image"],
  },
};

// 100% Google Search Console compliant Structured Data
// Avoids unsupported FAQPage deprecation warnings; adheres to strict Schema.org standards
const busJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://khujedekho.xyz/transit-buses#webpage",
      "url": "https://khujedekho.xyz/transit-buses",
      "name": "ঢাকা সিটি বাস রুট, ভাড়া ও ভ্রমণ স্পটের বাস সার্ভিস",
      "description": "ঢাকা সিটির লোকাল বাসের রুট, স্টপেজ ও বিআরটিএ ভাড়ার তালিকা এবং শীর্ষ ভ্রমণ স্পটে যাওয়ার বাস সার্ভিসের তথ্য।",
      "inLanguage": "bn-BD",
      "isPartOf": {
        "@type": "WebSite",
        "@id": "https://khujedekho.xyz/#website",
        "name": "খুঁজেদেখো (KhujeDekho)",
        "url": "https://khujedekho.xyz/"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://khujedekho.xyz/transit-buses#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "হোম",
          "item": "https://khujedekho.xyz/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "ঢাকা সিটি বাস ও ভ্রমণ স্পট",
          "item": "https://khujedekho.xyz/transit-buses"
        }
      ]
    }
  ]
};

export default function BusesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(busJsonLd) }}
      />
      {children}
    </>
  );
}
