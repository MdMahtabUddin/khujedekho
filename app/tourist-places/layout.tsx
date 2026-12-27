// app/tourist-places/layout.tsx - SEO Metadata for Bangladesh Tourist Places Directory
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "বাংলাদেশের দর্শনীয় স্থান ও ভ্রমণ গাইড — ১৪২টি স্থান",
  description: "৬৪ জেলার ১৪২টি দর্শনীয় স্থান — আসল ছবি, খোলার সময়, টিকেট ফি, নিজের লোকেশন থেকে দূরত্ব ও সময়, ম্যাপ আর সহজ রুটসহ ভ্রমণ গাইড।",
  keywords: [
    "বাংলাদেশের দর্শনীয় স্থান",
    "ঢাকা বিভাগের দর্শনীয় স্থান",
    "চট্টগ্রাম দর্শনীয় স্থান",
    "সিলেট পর্যটন স্থান",
    "সাজেক ভ্যালি ভ্রমণ গাইড",
    "কক্সবাজার সমুদ্র সৈকত",
    "রাতারগুল সোয়াম্প ফরেস্ট",
    "সাদাপাথর ভোলাগঞ্জ",
    "জাফলং সময়সূচি",
    "টাঙ্গুয়ার হাওর হাউসবোট",
    "লালবাগ কেল্লা টিকেট",
    "আহসান মঞ্জিল খোলার সময়",
    "পানাম নগর সোনারগাঁও",
    "KhujeDekho Tourist Places",
  ],
  openGraph: {
    title: "বাংলাদেশের দর্শনীয় স্থান ও ভ্রমণ গাইড - খুঁজে দেখো (KhujeDekho)",
    description: "ঢাকা, চট্টগ্রাম ও সিলেট বিভাগের সকল পর্যটন স্পটের হালনাগাদ তথ্য, খোলার সময়, টিকেট মূল্য ও রুট গাইড।",
    url: "https://khujedekho.xyz/tourist-places",
    siteName: "KhujeDekho",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "KhujeDekho Bangladesh Tourist Places",
      },
    ],
    locale: "bn_BD",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "বাংলাদেশের দর্শনীয় স্থান ও ভ্রমণ গাইড - খুঁজে দেখো",
    description: "ঢাকা, চট্টগ্রাম ও সিলেটের দর্শনীয় স্থানসমূহের বিস্তারিত গাইড ও জরুরি হটলাইন।",
  },
  alternates: {
    canonical: "https://khujedekho.xyz/tourist-places",
    languages: {
      "bn-BD": "https://khujedekho.xyz/tourist-places",
      en: "https://khujedekho.xyz/en/travel-guide",
      "x-default": "https://khujedekho.xyz/tourist-places",
    },
  },
};

export default function TouristPlacesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
