// app/transit-buses/layout.tsx - SEO layout: Dhaka city buses & tourist-spot bus services
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ঢাকা সিটি বাস রুট, ভাড়া ও ভ্রমণ স্পটের বাস সার্ভিস",
  description:
    "ঢাকা সিটির লোকাল বাসের রুট, স্টপেজ ও বিআরটিএ ভাড়া, শিক্ষার্থী হাফ পাস এবং ভ্রমণ স্পটে যাওয়ার বাস অপারেটর ও বোর্ডিং পয়েন্ট।",
  keywords: [
    "ঢাকা লোকাল বাসের রুট ও স্টপেজ",
    "ঢাকা চাকা বাস লাইভ লোকেশন",
    "ঢাকা বাস ভাড়া ক্যালকুলেটর",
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

// Structured data: WebPage + Breadcrumb + FAQPage (FAQ text matches the
// visible FAQ section in page.tsx exactly)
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
    },
    {
      "@type": "FAQPage",
      "@id": "https://khujedekho.xyz/transit-buses#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "ঢাকার বাসের লাইভ অবস্থান কি দেখা যায়?",
          "acceptedAnswer": { "@type": "Answer", "text": "শুধু ঢাকা চাকা বাসের ক্ষেত্রে হ্যাঁ — তাদের বাসে GPS ট্র্যাকিং চালু আছে এবং BusKothay.com-এ আসল লাইভ অবস্থান দেখা যায়। অন্যান্য লোকাল বাসের কোনো পাবলিক লাইভ GPS ফিড নেই, তাই এই পেজে অন্য বাসের অবস্থান অনুমান করে দেখানো হয় না।" }
        },
        {
          "@type": "Question",
          "name": "বাস কখন ছাড়বে বা কত মিনিটে আসবে জানা যাবে কি?",
          "acceptedAnswer": { "@type": "Answer", "text": "ঢাকার লোকাল বাসের প্রকাশিত কোনো টাইমটেবল নেই, তাই নির্দিষ্ট ছাড়ার সময় বা কাউন্টডাউন দেওয়া সম্ভব নয়। রুট কার্ডে সংগৃহীত আনুমানিক চলাচলের সময় ও ট্রিপ-ব্যবধান দেওয়া আছে — যানজটে প্রকৃত ব্যবধান বদলাতে পারে।" }
        },
        {
          "@type": "Question",
          "name": "ঢাকা সিটি বাসের ভাড়া কত?",
          "acceptedAnswer": { "@type": "Answer", "text": "সরকারি প্রজ্ঞাপন অনুযায়ী ২২ সেপ্টেম্বর ২০২৬ থেকে ঢাকা মহানগরে বাসের ভাড়া প্রতি কিলোমিটারে ২.৭০ টাকা, সর্বনিম্ন ভাড়া ১০ টাকা (মিনিবাসে ২.৬০ টাকা/কিমি, সর্বনিম্ন ৮ টাকা)। বাসে প্রদর্শিত অনুমোদিত ভাড়া চার্টই চূড়ান্ত। শিক্ষার্থীদের হাফ পাস সিটি সার্ভিসে আইডি কার্ড সাপেক্ষে বহাল আছে।" }
        },
        {
          "@type": "Question",
          "name": "ভাড়া বেশি নিলে অভিযোগ করবো কোথায়?",
          "acceptedAnswer": { "@type": "Answer", "text": "বিআরটিএ হেল্পলাইন ১৬১০৭ নম্বরে কল করে অভিযোগ করা যায়। জরুরি সহায়তার জন্য জাতীয় জরুরি সেবা ৯৯৯।" }
        },
        {
          "@type": "Question",
          "name": "ভ্রমণ স্পটের বাসের ভাড়া ও শিডিউল কি নিশ্চিত?",
          "acceptedAnswer": { "@type": "Answer", "text": "না, এগুলো সংগৃহীত আনুমানিক তথ্য। ঋতু, ছুটি ও চাহিদা অনুযায়ী ভাড়া ও শিডিউল বদলায় — টিকিট কাটার আগে অপারেটর বা বুকিং প্ল্যাটফর্মে যাচাই করুন।" }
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
