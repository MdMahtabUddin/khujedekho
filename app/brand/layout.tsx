// app/brand/layout.tsx - SEO Layout for Brand Guidelines & Assets
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ব্র্যান্ড আইডেন্টিটি ও মিডিয়া কিট | KhujeDekho (খুঁজে দেখো)",
  description:
    "KhujeDekho এর অফিসিয়াল ব্র্যান্ড গাইডলাইন, লোগো অ্যাসেট, আইকন এবং মিডিয়া কিট ডাউনলোড রিসোর্স।",
  alternates: {
    canonical: "https://khujedekho.vercel.app/brand",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function BrandLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
