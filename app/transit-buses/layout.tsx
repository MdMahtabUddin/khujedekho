// app/transit-buses/layout.tsx - SEO layout: Dhaka city buses & tourist-spot bus services
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "বাস — ঢাকা সিটি ও ৬৪ জেলার আন্তঃজেলা রুট, টার্মিনাল ও ভাড়া",
  description:
    "ঢাকা সিটি বাসের রুট-স্টপেজ-ভাড়া আর ৬৪ জেলার আন্তঃজেলা বাসের টার্মিনাল (সায়েদাবাদ/গাবতলী/মহাখালী/গুলিস্তান), অপারেটর ও বিআরটিএ নির্ধারিত ভাড়া।",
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
    title: "বাস — ঢাকা সিটি ও সারাদেশ আন্তঃজেলা | KhujeDekho",
    description:
      "ঢাকা সিটি বাস রুট ও ভাড়া, সারাদেশের আন্তঃজেলা টার্মিনাল, অপারেটর ও বিআরটিএ নির্ধারিত ভাড়া এক পেজে।",
    url: "https://khujedekho.xyz/transit-buses",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Dhaka City & Intercity Buses Bangladesh - KhujeDekho",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "বাস — ঢাকা সিটি ও সারাদেশ আন্তঃজেলা | KhujeDekho",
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
      "name": "বাস — ঢাকা সিটি ও ৬৪ জেলার আন্তঃজেলা রুট, টার্মিনাল ও ভাড়া",
      "description": "ঢাকা সিটি বাসের রুট, স্টপেজ ও ভাড়া এবং ৬৪ জেলার আন্তঃজেলা বাসের টার্মিনাল, অপারেটর ও বিআরটিএ নির্ধারিত ভাড়ার তথ্য।",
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
          "name": "বাস — ঢাকা সিটি ও আন্তঃজেলা",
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
        },
        {
          "@type": "Question",
          "name": "ঢাকা থেকে সারাদেশে বাস কোন টার্মিনাল থেকে ছাড়ে?",
          "acceptedAnswer": { "@type": "Answer", "text": "এই পেজে ৬৪ জেলার সবকটির তথ্য আছে। চট্টগ্রাম, কক্সবাজার, সিলেট, পাহাড়ি জেলা ও বরিশাল অঞ্চলের বাস মূলত সায়েদাবাদ–আরামবাগ থেকে; রাজশাহী, রংপুর, খুলনাসহ উত্তর ও দক্ষিণ-পশ্চিমের বাস গাবতলী থেকে; ময়মনসিংহ বিভাগের বাস মহাখালী থেকে; আর কাছের জেলার বাস গুলিস্তান–ফুলবাড়িয়া থেকেও ছাড়ে। অপারেটরভেদে কাউন্টার বদলাতে পারে — টিকিটে লেখা বোর্ডিং পয়েন্টই চূড়ান্ত।" }
        },
        {
          "@type": "Question",
          "name": "আন্তঃজেলা বাসের ভাড়া কত?",
          "acceptedAnswer": { "@type": "Answer", "text": "বিআরটিএর সেপ্টেম্বর ২০২৬-এ পুনঃনির্ধারিত তালিকা অনুযায়ী যেমন সায়েদাবাদ–চট্টগ্রাম ৫৯৩ টাকা (৫১ সিট), ঢাকা–কক্সবাজার ৯৬৭ টাকা, মহাখালী–ময়মনসিংহ ২৭৮ টাকা। এসি অপারেটরের ভাড়া এর চেয়ে বেশি ও আনুমানিক — এই পেজে যেখানে আনুমানিক লেখা আছে সেখানে কাউন্টার বা বুকিং প্ল্যাটফর্মে যাচাই করুন।" }
        },
        {
          "@type": "Question",
          "name": "আন্তঃজেলা বাসের টিকিট অনলাইনে কোথায় পাবো?",
          "acceptedAnswer": { "@type": "Answer", "text": "Shohoz (shohoz.com, হটলাইন ১৬৩৭৪) ও BDTickets (bdtickets.com, হটলাইন ১৬৪৬০) প্ল্যাটফর্মে ঢাকা থেকে বেশিরভাগ জেলার বাসের টিকিট অনলাইনে পাওয়া যায়। এই পেজের ‘সব বাস একসাথে খুঁজুন’ অংশে রুট বেছে Shohoz-এর সংগৃহীত সব ট্রিপের বিবরণ (অপারেটর, ছাড়ার সময়, ভাড়া, কোচ, বোর্ডিং পয়েন্ট) আর BDTickets-এর অপারেটর তালিকা এই পেজেই দেখতে পাবেন, বুকিং বোতামসহ। সংগৃহীত তথ্য ১৭ নভেম্বর ২০২৬-এর — নির্দিষ্ট তারিখের সময়, ভাড়া ও আসন বুকিং পেজেই চূড়ান্ত।" }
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
