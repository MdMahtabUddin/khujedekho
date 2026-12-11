import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "বাংলাদেশ জরুরি হেল্পলাইন নম্বর (999, 16263, 333, 109)",
  description:
    "বাংলাদেশের সকল জরুরি ও টোল-ফ্রি নম্বর: ৯৯৯ (পুলিশ, ফায়ার, অ্যাম্বুলেন্স), ১৬২৬৩ (স্বাস্থ্য), ৩৩৩ (নাগরিক সেবা), ১০৯, ১০৯৮ ও ১৬১৬৩ — এক ক্লিকে কল করুন।",
  keywords: [
    "emergency helpline bangladesh",
    "জরুরি হেল্পলাইন নম্বর বাংলাদেশ",
    "999 bangladesh",
    "16263 health line",
    "333 bangladesh",
    "109 women helpline",
    "1098 child helpline",
    "16163 fire service",
    "টোল ফ্রি হেল্পলাইন",
    "পুলিশ ফায়ার সার্ভিস অ্যাম্বুলেন্স নম্বর",
    "khujedekho emergency helpline",
  ],
  alternates: {
    canonical: "https://khujedekho.xyz/emergency-helpline",
  },
  openGraph: {
    title: "বাংলাদেশ ২৪/৭ জরুরি হেল্পলাইন ও টোল-ফ্রি নম্বর | KhujeDekho",
    description:
      "৯৯৯, ১৬২৬৩, ৩৩৩, ১০৯, ১০৯৮, ১৬১৬৩ সহ বাংলাদেশের সব জরুরি হেল্পলাইন নম্বর এক জায়গায় — সরাসরি কল ও কপি সুবিধা।",
    url: "https://khujedekho.xyz/emergency-helpline",
    type: "website",
    locale: "bn_BD",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "বাংলাদেশ ২৪/৭ জরুরি হেল্পলাইন ও টোল-ফ্রি নম্বর - KhujeDekho",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "বাংলাদেশ ২৪/৭ জরুরি হেল্পলাইন নম্বর | KhujeDekho",
    description: "৯৯৯, ১৬২৬৩, ৩৩৩, ১০৯, ১০৯৮ ও সকল সরকারি টোল-ফ্রি নম্বর।",
    images: ["/opengraph-image"],
  },
};

const jsonLdHelpline = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://khujedekho.xyz/emergency-helpline#webpage",
      url: "https://khujedekho.xyz/emergency-helpline",
      name: "বাংলাদেশ জরুরি হেল্পলাইন নম্বর ডিরেক্টরি",
      inLanguage: ["bn-BD", "en-US"],
      isPartOf: { "@id": "https://khujedekho.xyz/#website" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "হোম", item: "https://khujedekho.xyz" },
        {
          "@type": "ListItem",
          position: 2,
          name: "জরুরি হেল্পলাইন",
          item: "https://khujedekho.xyz/emergency-helpline",
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "বাংলাদেশে পুলিশ, ফায়ার সার্ভিস ও অ্যাম্বুলেন্সের জরুরি নম্বর কত?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "বাংলাদেশে পুলিশ, ফায়ার সার্ভিস ও জরুরি অ্যাম্বুলেন্সের জাতীয় টোল-ফ্রি নম্বর হলো ৯৯৯ (999)। এটি ২৪ ঘণ্টা সম্পূর্ণ বিনামূল্যে সচল থাকে।",
          },
        },
        {
          "@type": "Question",
          name: "২৪ ঘণ্টা ফ্রি ডাক্তারের পরামর্শের হেল্পলাইন নম্বর কত?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "স্বাস্থ্য অধিদপ্তরের স্বাস্থ্য বাতায়ন হেল্পলাইন ১৬২৬৩ (16263) নম্বরে কল করে ২৪ ঘণ্টা অভিজ্ঞ এমবিবিএস ডাক্তারের পরামর্শ পাওয়া যায়।",
          },
        },
        {
          "@type": "Question",
          name: "সরকারি সেবা, নারী ও শিশু সহায়তার হেল্পলাইনগুলো কী কী?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "জাতীয় তথ্য ও নাগরিক সেবা ৩৩৩ (333), নারী ও শিশু নির্যাতন প্রতিরোধ ১০৯ (109), চাইল্ড হেল্পলাইন ১০৯৮ (1098), এবং দুর্যোগের আগাম বার্তা ১০৯০ (1090)।",
          },
        },
      ],
    },
  ],
};

export default function EmergencyHelplineLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdHelpline) }}
      />
      {children}
    </>
  );
}
