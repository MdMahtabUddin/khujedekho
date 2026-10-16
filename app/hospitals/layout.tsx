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
