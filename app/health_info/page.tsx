import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import UnifiedHealthHub from "@/components/UnifiedHealthHub";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "জরুরি স্বাস্থ্য ২৪/৭, DGHS, সরকারি হাসপাতাল ও টিকা গাইড | KhujeDekho",
  description:
    "স্বাস্থ্য অধিদপ্তর (DGHS) লাইভ সিস্টেমস, ৫৯+ সরকারি মেডিকেল কলেজ ও জেলা হাসপাতাল, ওপিডি কাউন্টার, অ্যাম্বুলেন্স, মেডিকেল টেস্ট ফি, বেড-আইসিইউ চার্জ ও ইপিআই টিকাদান তথ্য।",
  alternates: {
    canonical: "https://khujedekho.vercel.app/health_info",
  },
};

export default function HealthInfoPage() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 py-8 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="mx-auto max-w-7xl space-y-5">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>মূল পাতায় ফিরুন</span>
          </Link>
        </div>
        <UnifiedHealthHub />
      </div>
    </div>
  );
}
