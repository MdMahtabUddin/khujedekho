// app/holidays/layout.tsx - Official Bangladesh Holidays SEO Layout
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "সরকারি ছুটির তালিকা ২০২৬-২০২৭ (বাংলাদেশ ক্যালেন্ডার)",
  description:
    "বাংলাদেশ সরকারের অনুমোদিত ২০২৬-২০২৭ সালের সকল সাধারণ ছুটি, নির্বাহী আদেশে ছুটি ও ঐচ্ছিক ছুটির পূর্ণাঙ্গ তালিকা এবং ব্যাংক ও শিক্ষা প্রতিষ্ঠানের ছুটির দিনপঞ্জি।",
  keywords: [
    "সরকারি ছুটির তালিকা ২০২৬",
    "বাংলাদেশ সরকারি ছুটি",
    "govt holiday calendar bd 2026",
    "ব্যাংক ছুটির তালিকা",
    "পহেলা বৈশাখ ছুটি",
    "ঈদুল ফিতর ছুটি ২০২৬",
    "ঈদুল আজহা ছুটি ২০২৬",
    "দুর্গাপূজা ছুটি",
    "জাতীয় শোক দিবস",
    "বিজয় দিবস ছুটি",
    "শহীদ দিবস ও আন্তর্জাতিক মাতৃভাষা দিবস",
    "খুঁজে দেখো ছুটির দিনপঞ্জি",
  ],
  alternates: {
    canonical: "https://khujedekho.xyz/holidays",
  },
  openGraph: {
    title: "বাংলাদেশ সরকারি ছুটির ক্যালেন্ডার ২০২৬-২০২৭ | KhujeDekho",
    description: "সব সরকারি, ব্যাংক ও ঐচ্ছিক ছুটির লাইভ কাউন্টডাউন ও দিনপঞ্জি।",
    url: "https://khujedekho.xyz/holidays",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "বাংলাদেশ সরকারি ছুটির ক্যালেন্ডার ২০২৬-২০২৭ - KhujeDekho",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "বাংলাদেশ সরকারি ছুটির ক্যালেন্ডার | KhujeDekho",
    description: "২০২৬ সালের সকল সাধারণ ও নির্বাহী ছুটি সহজে জানুন।",
    images: ["/opengraph-image"],
  },
};

export default function HolidaysLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
