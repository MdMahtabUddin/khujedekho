// app/hospitals/layout.tsx - SEO Layout for Hospitals & Emergency Directory
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ঢাকা, চট্টগ্রাম ও সিলেট জরুরি হাসপাতাল ও আইসিইউ ডিরেক্টরি",
  description:
    "ঢাকা, চট্টগ্রাম ও সিলেট বিভাগের ৫০০+ সরকারি ও শীর্ষ বেসরকারি হাসপাতাল, ২৪/৭ জরুরি ইমার্জেন্সি বিভাগ, আইসিইউ (ICU/CCU) বেড ও সরাসরি ফোন নম্বর এবং অ্যাম্বুলেন্স সেবা তালিকা।",
  keywords: [
    "জরুরি হাসপাতাল ঢাকা",
    "Dhaka emergency hospital list",
    "ঢাকা মেডিকেল কলেজ হাসপাতাল ফোন নম্বর",
    "স্কয়ার হাসপাতাল হেল্পলাইন",
    "এভারকেয়ার হাসপাতাল ঢাকা",
    "আইসিইউ বেড হেল্পলাইন ঢাকা",
    "ICU bed helpline bangladesh",
    "চট্টগ্রাম মেডিকেল কলেজ হাসপাতাল",
    "সিলেট এম এ জি ওসমানী মেডিকেল",
    "জাতীয় জরুরি হেল্পলাইন ৯৯৯",
    "সরকারি হাসপাতাল তালিকা",
    "dhaka 24/7 hospital emergency number",
  ],
  alternates: {
    canonical: "https://khujedekho.vercel.app/hospitals",
  },
  openGraph: {
    title: "ঢাকা, চট্টগ্রাম ও সিলেট জরুরি হাসপাতাল ডিরেক্টরি | KhujeDekho",
    description: "জরুরি হাসপাতাল, আইসিইউ ও অ্যাম্বুলেন্স ফোন নম্বর এক ক্লিকে।",
    url: "https://khujedekho.vercel.app/hospitals",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "জরুরি হাসপাতাল ও আইসিইউ ডিরেক্টরি | KhujeDekho",
    description: "ঢাকা, চট্টগ্রাম ও সিলেটের হাসপাতাল ও ইমার্জেন্সি ফোন নম্বর।",
  },
};

const hospitalJsonLd = {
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
          "name": "জরুরি হাসপাতাল ও সেবা",
          "item": "https://khujedekho.vercel.app/hospitals",
        },
      ],
    },
    {
      "@type": "MedicalWebPage",
      "name": "বাংলাদেশ জরুরি হাসপাতাল ও স্বাস্থ্যসেবা ডিরেক্টরি",
      "description": "ঢাকা, চট্টগ্রাম ও সিলেট বিভাগের সরকারি ও বেসরকারি হাসপাতালের জরুরি ফোন নম্বর",
      "specialty": "Emergency Medicine",
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "ঢাকার প্রধান ২৪ ঘণ্টা জরুরি হাসপাতাল কোনগুলো?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "ঢাকা মেডিকেল কলেজ হাসপাতাল (DMCH), স্কয়ার হাসপাতাল, এভারকেয়ার হাসপাতাল, ইউনাইটেড হাসপাতাল, ল্যাবএইড কার্ডিয়াক হাসপাতাল, বারডেম এবং জাতীয় হৃদরোগ ইনস্টিটিউট ২৪ ঘণ্টা জরুরি ও ট্রমা সেবা প্রদান করে।",
          },
        },
        {
          "@type": "Question",
          "name": "জরুরি অ্যাম্বুলেন্স সেবা পেতে কোন নম্বরে কল করব?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "জরুরি প্রয়োজনে বাংলাদেশ সরকারের জাতীয় জরুরি হেল্পলাইন ৯৯৯ (999)-এ কল করে তাৎক্ষণিক অ্যাম্বুলেন্স সহায়তা পাওয়া যায়। এছাড়া KhujeDekho-এর অ্যাম্বুলেন্স ডিরেক্টরি থেকে সরাসরি এলাকাভিত্তিক প্রাইভেট অ্যাম্বুলেন্সে যোগাযোগ করা যায়।",
          },
        },
      ],
    },
  ],
};

export default function HospitalsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(hospitalJsonLd) }}
      />
      {children}
    </>
  );
}
