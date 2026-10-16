// app/forex/layout.tsx - SEO Layout for Live Forex Currency Rates Hub
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ডলার ও বৈদেশিক মুদ্রার লাইভ বিনিময় হার ও কার্ব মার্কেট রেট",
  description:
    "বাংলাদেশ ব্যাংক ও মানি এক্সচেঞ্জ রেট অনুযায়ী মার্কিন ডলার (USD), ইউরো (EUR), সৌদি রিয়াল (SAR), ইউএই দিরহাম (AED), মালয়েশিয়ান রিঙ্গিত ও ব্রিটিশ পাউন্ডের অফিশিয়াল ও কার্ব মার্কেট লাইভ ক্রয়-বিক্রয় রেট।",
  keywords: [
    "আজকের ডলারের দাম",
    "dollar rate in bangladesh today",
    "সৌদি রিয়াল আজকের রেট",
    "saudi riyal rate in bd",
    "বাংলাদেশ ব্যাংক মানি এক্সচেঞ্জ রেট",
    "কার্ব মার্কেট ডলার রেট",
    "ইউরো রেট বাংলাদেশ",
    "আজকের টাকার মান",
  ],
  alternates: {
    canonical: "https://khujedekho.vercel.app/forex",
  },
  openGraph: {
    title: "ডলার ও বৈদেশিক মুদ্রার লাইভ রেট | KhujeDekho",
    description: "ডলার, রিয়াল, দিরহাম ও ইউরোর আজকের লাইভ কার্ব মার্কেট ও ব্যাংক রেট।",
    url: "https://khujedekho.vercel.app/forex",
    type: "website",
  },
};

export default function ForexLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
