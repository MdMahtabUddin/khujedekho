// app/buses/layout.tsx - Clean Production SEO Layout for Bangladesh Buses & Tolls Hub
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ঢাকা লোকাল বাস রুট ও ভাড়া ফাইন্ডার, বাংলাদেশ এক্সপ্রেস বাস লাইভ শিডিউল ও টোল প্লাজা | KhujeDekho",
  description:
    "ঢাকা সিটির সব লোকাল বাসের রুট ও স্টপেজ, বিআরটিএ সরকারি ও হাফ পাস ভাড়া ক্যালকুলেটর। গ্রিন লাইন, হানিফ, সোহাগ, শ্যামলী, এনা সহ আন্তঃজেলা বাস ট্র্যাকিং, পদ্মা সেতু ও এক্সপ্রেসওয়ে টোল রাডার।",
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
    "বাংলাদেশ বাস লাইভ ট্র্যাকিং",
    "Bangladesh intercity bus live tracking",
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
    "ঢাকা এলিভেটেড এক্সপ্রেসওয়ে টোল",
    "পদ্মা সেতু টোল প্লাজা লাইভ কিউ",
    "গাবতলী বাস টার্মিনাল",
    "মহাখালী বাস টার্মিনাল",
    "সায়েদাবাদ বাস টার্মিনাল",
  ],
  alternates: {
    canonical: "https://khujedekho.vercel.app/buses",
  },
  openGraph: {
    title: "বাংলাদেশ এক্সপ্রেস বাস লাইভ ট্র্যাকিং ও ঢাকা লোকাল বাস রুট ফাইন্ডার | KhujeDekho",
    description:
      "ঢাকা সিটির সকল লোকাল বাস রুট, বিআরটিএ কিলোমিটার ভিত্তিক ভাড়া এবং গ্রিন লাইন, হানিফ, সোহাগ সহ দূরপাল্লার বাসের লাইভ শিডিউল ও টোল প্লাজা কিউ।",
    url: "https://khujedekho.vercel.app/buses",
    type: "website",
    images: [
      {
        url: "/logo-app-icon.jpg",
        width: 1200,
        height: 1200,
        alt: "Bangladesh Buses & Tolls Hub - KhujeDekho",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "বাংলাদেশ এক্সপ্রেস বাস লাইভ ট্র্যাকিং ও ঢাকা লোকাল বাস রুট ফাইন্ডার | KhujeDekho",
    description: "ঢাকা সিটি লোকাল বাস ও দূরপাল্লার শীর্ষ অপারেটরদের লাইভ ট্র্যাকিং, সময়সূচি ও ভাড়া চার্ট।",
    images: ["/logo-app-icon.jpg"],
  },
};

// 100% Google Search Console compliant Structured Data
// Avoids unsupported FAQPage deprecation warnings; adheres to strict Schema.org standards
const busJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://khujedekho.vercel.app/buses#webpage",
      "url": "https://khujedekho.vercel.app/buses",
      "name": "ঢাকা লোকাল বাস রুট ও বাংলাদেশ এক্সপ্রেস বাস লাইভ শিডিউল",
      "description": "ঢাকা সিটির সকল লোকাল বাসের রুট, স্টপেজ ও বিআরটিএ অনুমোদিত ভাড়ার পূর্ণাঙ্গ তালিকা এবং দূরপাল্লার বাসের লাইভ সময়সূচি।",
      "inLanguage": "bn-BD",
      "isPartOf": {
        "@type": "WebSite",
        "@id": "https://khujedekho.vercel.app/#website",
        "name": "খুঁজেদেখো (KhujeDekho)",
        "url": "https://khujedekho.vercel.app/"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://khujedekho.vercel.app/buses#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "হোম",
          "item": "https://khujedekho.vercel.app/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "বাস ও টোল হাব",
          "item": "https://khujedekho.vercel.app/buses"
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
