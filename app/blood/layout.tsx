// app/blood/layout.tsx - SEO Layout for Blood Bank & Donor Directory Hub
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "জরুরি ব্লাড ব্যাংক ও রক্তদাতা সংস্থা ডিরেক্টরি বাংলাদেশ",
  description:
    "রেড ক্রিসেন্ট, সন্ধানী, বাঁধন ও কোয়ান্টাম ফাউন্ডেশন সহ বাংলাদেশের সকল অনুমোদিত সরকারি ও বেসরকারি ব্লাড ব্যাংকের সরাসরি হটলাইন, ঠিকানা ও জরুরি রক্তদাতার খোঁজ নিন।",
  keywords: [
    "জরুরি ব্লাড ব্যাংক ঢাকা",
    "blood bank dhaka bangladesh",
    "কোয়ান্টাম ব্লাড ব্যাংক ফোন নম্বর",
    "সন্ধানী ব্লাড ব্যাংক",
    "বাঁধন রক্তদান কর্মসূচি",
    "রেড ক্রিসেন্ট ব্লাড ব্যাংক",
    "রক্তের সন্ধান জরুরি",
    "নেগেটিভ ব্লাড ডোনার ঢাকা",
  ],
  alternates: {
    canonical: "https://khujedekho.vercel.app/blood",
  },
  openGraph: {
    title: "জরুরি ব্লাড ব্যাংক ও রক্তদাতা সংস্থা | KhujeDekho",
    description: "সন্ধানী, বাঁধন, কোয়ান্টাম ও রেড ক্রিসেন্ট ব্লাড ব্যাংকের হটলাইন।",
    url: "https://khujedekho.vercel.app/blood",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "জরুরি ব্লাড ব্যাংক ডিরেক্টরি | KhujeDekho",
    description: "জরুরি রক্তের প্রয়োজনে অনুমোদিত ব্লাড ব্যাংকের ফোন নম্বর।",
  },
};

const bloodJsonLd = {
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
          "name": "ব্লাড ব্যাংক ডিরেক্টরি",
          "item": "https://khujedekho.vercel.app/blood",
        },
      ],
    },
    {
      "@type": "CivicService",
      "name": "বাংলাদেশ জরুরি ব্লাড ব্যাংক ও রক্তদাতা নেটওয়ার্ক",
      "serviceType": "Blood Donation & Bank Coordination Directory",
      "provider": {
        "@type": "Organization",
        "name": "KhujeDekho",
        "url": "https://khujedekho.vercel.app",
      },
      "areaServed": "Bangladesh",
      "description": "অনুমোদিত সরকারি ও স্বেচ্ছাসেবী ব্লাড ব্যাংকের সার্বক্ষণিক হটলাইন",
    },
  ],
};

export default function BloodLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(bloodJsonLd) }}
      />
      {children}
    </>
  );
}
