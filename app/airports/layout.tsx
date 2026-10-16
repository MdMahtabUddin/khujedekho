// app/airports/layout.tsx - SEO Layout for Bangladesh Airports Directory Hub
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "বাংলাদেশের আন্তর্জাতিক ও অভ্যন্তরীণ বিমানবন্দর ডিরেক্টরি",
  description:
    "হযরত শাহজালাল (ঢাকা), শাহ আমানত (চট্টগ্রাম), ওসমানী (সিলেট), কক্সবাজার, সৈয়দপুর ও যশোর সহ বাংলাদেশের সকল আন্তর্জাতিক ও অভ্যন্তরীণ বিমানবন্দর টার্মিনাল গাইড ও হেল্পলাইন।",
  keywords: [
    "বাংলাদেশের বিমানবন্দর তালিকা",
    "হযরত শাহজালাল আন্তর্জাতিক বিমানবন্দর ঢাকা",
    "চট্টগ্রাম শাহ আমানত বিমানবন্দর",
    "সিলেট ওসমানী আন্তর্জাতিক বিমানবন্দর",
    "কক্সবাজার বিমানবন্দর সময়সূচী",
  ],
  alternates: {
    canonical: "https://khujedekho.vercel.app/airports",
  },
  openGraph: {
    title: "বাংলাদেশের বিমানবন্দর ডিরেক্টরি | KhujeDekho",
    description: "সকল অভ্যন্তরীণ ও আন্তর্জাতিক বিমানবন্দরের বিবরণ ও ফোন নম্বর।",
    url: "https://khujedekho.vercel.app/airports",
    type: "website",
  },
};

export default function AirportsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
