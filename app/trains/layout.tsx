// app/trains/layout.tsx - SEO Layout for Bangladesh Railway Train Hub
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "বাংলাদেশ রেলওয়ে ট্রেন শিডিউল, লাইভ লোকেশন ও টিকিট প্রাপ্যতা",
  description:
    "বাংলাদেশ রেলওয়ের সকল আন্তঃনগর ও মেইল ট্রেনের রিয়েল-টাইম সময়সূচি, ভাড়ার তালিকা, ট্রেনের লাইভ রানিং স্ট্যাটাস এবং অনলাইন ট্রেনের টিকিট প্রাপ্যতা ও অগ্রিম বুকিং নির্দেশিকা।",
  keywords: [
    "বাংলাদেশ রেলওয়ে ট্রেন শিডিউল",
    "Bangladesh railway train schedule",
    "অনলাইন ট্রেন টিকিট",
    "train ticket online bd",
    "ট্রেন লাইভ ট্র্যাকিং",
    "train live tracking bd",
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
    canonical: "https://khujedekho.xyz/trains",
  },
  openGraph: {
    title: "বাংলাদেশ রেলওয়ে ট্রেন শিডিউল ও লাইভ ট্র্যাকিং | KhujeDekho",
    description:
      "সকল আন্তঃনগর ট্রেনের সময়সূচি, টিকিট প্রাপ্যতা, ভাড়ার চার্ট ও লাইভ ট্রেন রানিং স্ট্যাটাস।",
    url: "https://khujedekho.xyz/trains",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "বাংলাদেশ রেলওয়ে ট্রেন শিডিউল ও লাইভ ট্র্যাকিং - KhujeDekho",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "বাংলাদেশ রেলওয়ে ট্রেন শিডিউল ও টিকিট | KhujeDekho",
    description: "ট্রেনের সময়সূচি, লাইভ লোকেশন ও টিকিট প্রাপ্যতা জেনে নিন।",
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
          "item": "https://khujedekho.xyz/trains",
        },
      ],
    },
    {
      "@type": "Service",
      "name": "বাংলাদেশ রেলওয়ে সেবা ও ট্রেন ট্র্যাকিং",
      "serviceType": "Public Railway Transit Information",
      "provider": {
        "@type": "Organization",
        "name": "KhujeDekho",
        "url": "https://khujedekho.xyz",
      },
      "areaServed": "Bangladesh",
      "description": "সকল আন্তঃনগর ট্রেনের রিয়েল-টাইম সময়সূচি, ভাড়ার তালিকা ও টিকিট প্রাপ্যতা",
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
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
            "text": "কক্সবাজার এক্সপ্রেস (৮১৩/৮১৪) এবং পর্যটক এক্সপ্রেস (৮১৫/৮১৬) ঢাকা কমলাপুর থেকে নিয়মিত ছেড়ে যায়। ভ্রমণ সময় প্রায় ৮ ঘণ্টা ১০ মিনিট। শোভন চেয়ার ভাড়া ৬৯৫ টাকা ও স্নিগ্ধা এসি চেয়ার ভাড়া ১৩২৫ টাকা।",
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
