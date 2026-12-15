// app/transit-trains/layout.tsx - SEO Layout for Bangladesh Railway Train Hub
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "বাংলাদেশ রেলওয়ে আন্তঃনগর ট্রেন শিডিউল ও ভাড়া",
  description:
    "বাংলাদেশ রেলওয়ের আন্তঃনগর ট্রেনের শিডিউলভিত্তিক সময়সূচি ও ভাড়ার তালিকা; লাইভ অবস্থানের জন্য SMS TR <ট্রেন নম্বর> → 16318, টিকিটের জন্য অফিসিয়াল ই-টিকিট পোর্টাল।",
  keywords: [
    "বাংলাদেশ রেলওয়ে ট্রেন শিডিউল",
    "Bangladesh railway train schedule",
    "অনলাইন ট্রেন টিকিট",
    "train ticket online bd",
    "ট্রেন শিডিউল",
    "train location sms 16318",
    "ঢাকা টু কক্সবাজার ট্রেন",
    "cox's bazar express schedule",
    "পর্যটক এক্সপ্রেস",
    "সুবর্ণ এক্সপ্রেস সময়সূচী",
    "সোনার বাংলা এক্সপ্রেস",
    "ঢাকা টু চট্টগ্রাম ট্রেনের সময়সূচী",
    "ঢাকা টু সিলেট ট্রেন",
    "পারাবত এক্সপ্রেস",
    "কমলাপুর রেলওয়ে স্টেশন",
    "রেলসেবা টিকিট অ্যাপ",
    "ট্রেন ভাড়া তালিকা ২০২৬",
    "বাংলাদেশ রেলওয়ে হেল্পলাইন ১৩১",
  ],
  alternates: {
    canonical: "https://khujedekho.xyz/transit-trains",
  },
  openGraph: {
    title: "বাংলাদেশ রেলওয়ে ট্রেন শিডিউল ও ভাড়া | KhujeDekho",
    description:
      "আন্তঃনগর ট্রেনের শিডিউলভিত্তিক সময়সূচি ও ভাড়ার চার্ট; টিকিট অফিসিয়াল ই-টিকিট পোর্টালে।",
    url: "https://khujedekho.xyz/transit-trains",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "বাংলাদেশ রেলওয়ে ট্রেন শিডিউল ও ভাড়া - KhujeDekho",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "বাংলাদেশ রেলওয়ে ট্রেন শিডিউল ও টিকিট | KhujeDekho",
    description: "ট্রেনের শিডিউলভিত্তিক সময়সূচি ও ভাড়া জেনে নিন।",
    images: ["/opengraph-image"],
  },
};

const trainJsonLd = {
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
          "name": "ট্রেন সার্ভিস ও টিকিট",
          "item": "https://khujedekho.xyz/transit-trains",
        },
      ],
    },
    {
      "@type": "Service",
      "name": "বাংলাদেশ রেলওয়ে ট্রেন শিডিউল ও ভাড়া",
      "serviceType": "Public Railway Transit Information",
      "provider": {
        "@type": "Organization",
        "name": "KhujeDekho",
        "url": "https://khujedekho.xyz",
      },
      "areaServed": "Bangladesh",
      "description": "আন্তঃনগর ট্রেনের শিডিউলভিত্তিক সময়সূচি ও ভাড়ার তালিকা",
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "ট্রেন এখন কোথায় আছে — আসল অবস্থান কীভাবে জানব?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "বাংলাদেশ রেলওয়ের কোনো পাবলিক লাইভ GPS নেই, তাই এই পেজের অবস্থা শিডিউলভিত্তিক। আসল অবস্থান জানতে মোবাইলের মেসেজে TR লিখে স্পেস দিয়ে ট্রেন নম্বর (ইংরেজি অঙ্কে) পাঠান 16318 নম্বরে — যেমন TR 788। ফিরতি SMS-এ ট্রেনের সর্বশেষ অবস্থান জানানো হয় (SMS চার্জ প্রযোজ্য হতে পারে)।",
          },
        },
        {
          "@type": "Question",
          "name": "বাংলাদেশ রেলওয়ের অনলাইন ট্রেনের টিকিট কীভাবে কাটব?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "বাংলাদেশ রেলওয়ের অফিশিয়াল পোর্টাল eticket.railway.gov.bd অথবা 'Rail Sheba' মোবাইল অ্যাপের মাধ্যমে জাতীয় পরিচয়পত্র (NID) দিয়ে রেজিস্ট্রেশন করে সহজেই ট্রেনের টিকিট বুক করা যায়।",
          },
        },
        {
          "@type": "Question",
          "name": "ঢাকা টু কক্সবাজার এক্সপ্রেস ও পর্যটক এক্সপ্রেস ট্রেনের সময়সূচী কী?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "কক্সবাজার এক্সপ্রেস (৮১৪) ঢাকা কমলাপুর থেকে রাত ১১টায় ছেড়ে সকাল ৭টা ২০ মিনিটে কক্সবাজার পৌঁছায়; শোভন চেয়ার ভাড়া ৭৫৪ টাকা, স্নিগ্ধা ১,৪৪৩ টাকা। পর্যটক এক্সপ্রেস (৮১৬) সকাল ৬টা ১৫ মিনিটে ছেড়ে দুপুর ২টা ৪০ মিনিটে পৌঁছায়; শোভন চেয়ার ৬৯৫ টাকা, স্নিগ্ধা ১,৩২৫ টাকা। দুটি ট্রেনেরই সাপ্তাহিক বন্ধের দিন আছে — উপরের তালিকায় দেখুন।",
          },
        },
        {
          "@type": "Question",
          "name": "বাংলাদেশ রেলওয়ে কাস্টমার কেয়ার ও টিকিট হেল্পলাইন নম্বর কত?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "যেকোনো মোবাইল অপারেটর থেকে বাংলাদেশ রেলওয়ের কেন্দ্রীয় হটলাইন ১৩১ (131) ডায়াল করে ট্রেনের শিডিউল ও টিকিট সম্পর্কিত সহায়তা পাওয়া যায়।",
          },
        },
      ],
    },
  ],
};

export default function TrainsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(trainJsonLd) }}
      />
      {children}
    </>
  );
}
