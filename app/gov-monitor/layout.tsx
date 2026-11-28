import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "সরকারি ওয়েবসাইট ও চাকরি মনিটর (১৮টি অফিসিয়াল পোর্টাল লাইভ)",
  description:
    "বিসিএস, পিএসসি, টেলিটক, শিক্ষা বোর্ড, ডিএসএইচই, বিপিপিএ ই-টেন্ডার ও সরকারি মন্ত্রণালয়ের সর্বশেষ সার্কুলার ও নোটিশ লাইভ মনিটর।",
  keywords: [
    "সরকারি চাকরি সার্কুলার লাইভ",
    "BPSC তেলেটক নোটিশ",
    "BPPA e-GP টেন্ডার",
    "সরকারি অফিসিয়াল নোটিশ মনিটর",
    "বাংলাদেশ সরকারি পোর্টাল",
  ],
  alternates: {
    canonical: "https://khujedekho.xyz/gov-monitor",
  },
  openGraph: {
    title: "সরকারি পোর্টাল ও সার্কুলার লাইভ মনিটর | KhujeDekho",
    description:
      "১৮টি সরকারি পোর্টালের সর্বশেষ চাকরির সার্কুলার, ভর্তি বিজ্ঞপ্তি ও নোটিশ এক জায়গায়।",
    url: "https://khujedekho.xyz/gov-monitor",
    type: "website",
  },
};

export default function GovMonitorLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
