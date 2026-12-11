// app/search/layout.tsx - SEO Layout for Civic Directory Search
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "দোকান, হাসপাতাল, ফার্মেসি ও সার্ভিস সার্চ | সঠিক সময়ে সঠিক ঠিকানায়",
  description:
    "ঢাকা, চট্টগ্রাম ও সিলেট সহ বাংলাদেশের যেকোনো হাসপাতাল, ২৪ ঘণ্টা ফার্মেসি, মার্কেট, ব্যাংক, শোরুম ও রেস্তোরাঁ এখন খোলা নাকি বন্ধ খুঁজুন। লাইভ দূরত্ব, ফোন নম্বর ও বাস রুট সহ।",
  keywords: [
    "দোকান খোঁজার অ্যাপ",
    "২৪ ঘণ্টা ফার্মেসি ঢাকা",
    "কাছের হাসপাতাল ঢাকা",
    "এখন খোলা দোকান",
    "dhaka shop opening hours search",
    "pharmacy open now near me",
  ],
  alternates: {
    canonical: "https://khujedekho.xyz/search",
  },
  robots: {
    index: false,
    follow: true,
  },
  openGraph: {
    title: "দোকান, হাসপাতাল ও সেবা সার্চ | KhujeDekho",
    description: "যাওয়ার আগে দেখে নিন প্রতিষ্ঠানটি এখন খোলা কিনা।",
    url: "https://khujedekho.xyz/search",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "দোকান, হাসপাতাল ও সেবা সার্চ - KhujeDekho",
      },
    ],
  },
};

export default function SearchLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
