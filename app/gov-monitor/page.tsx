// app/gov-monitor/page.tsx - Dedicated 20-Category Government Notice Monitor & 18 Official Data Sources Hub
import React from "react";
import Link from "next/link";
import GovOfficialMonitorHub from "@/components/GovOfficialMonitorHub";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export const metadata = {
  title: "সরকারি নোটিশ, নিয়োগ, গেজেট ও দরপত্র লাইভ মনিটর (২০ ক্যাটাগরি ও ১৮ সরকারি সোর্স) | খুঁজে দেখো",
  description:
    "গণপ্রজাতন্ত্রী বাংলাদেশ সরকারের ১৮টি প্রধান অফিসিয়াল পোর্টাল (bangladesh.gov.bd, alljobs.teletalk.com.bd, bpsc.gov.bd, dpe.gov.bd, dshe.gov.bd, eprocure.gov.bd, nbr.gov.bd ও গেজেট পোর্টাল) থেকে ২০টি ক্যাটাগরিতে রিয়েল-টাইম তথ্য মনিটরিং।",
};

export default function GovMonitorPage() {
  return (
    <main className="min-h-screen bg-zinc-50/70 dark:bg-zinc-950 py-6 sm:py-10 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              href="/gov-services?tab=jobs"
              className="inline-flex items-center gap-2 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 px-3.5 py-2 text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:border-emerald-500 transition-colors shadow-2xs"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>সরকারি সেবা হাবে ফিরুন</span>
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-600 dark:text-zinc-400 hover:text-emerald-600"
            >
              <span>হোমপেজ</span>
            </Link>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 dark:bg-emerald-950/80 border border-emerald-200 dark:border-emerald-800 px-3.5 py-1 text-xs font-black text-emerald-800 dark:text-emerald-300">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            <span>২০টি ক্যাটাগরি • ১৮টি সরকারি ডোমেইন • ২৪/৭ লাইভ মনিটরিং</span>
          </div>
        </div>

        <GovOfficialMonitorHub />
      </div>
    </main>
  );
}
