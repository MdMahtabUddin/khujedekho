// app/tolls/page.tsx - Unified Transition to Buses & Tolls Hub
"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import { Coins, ArrowRight, Bus, Compass } from "lucide-react";

export default function TollsRedirectPage() {
  const router = useRouter();
  const { lang } = useLanguage();

  useEffect(() => {
    // Automatically redirect to the unified Buses & Tolls Hub
    const timer = setTimeout(() => {
      router.replace("/buses?tab=tolls");
    }, 100);
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-16 bg-zinc-50 dark:bg-zinc-950">
      <div className="max-w-md w-full rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-8 text-center space-y-5 shadow-2xl animate-in fade-in zoom-in-95">
        <div className="mx-auto relative flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-amber-500 via-orange-600 to-indigo-700 text-white shadow-xl shadow-amber-500/25">
          <Coins className="h-10 w-10 animate-bounce" />
          <span className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-white text-[10px] font-bold border-2 border-white dark:border-zinc-900">
            🚌
          </span>
        </div>

        <div>
          <span className="inline-block rounded-full bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 px-3 py-1 text-xs font-black mb-2">
            {lang === "bn" ? "একীভূত ট্রানজিট হাব" : "Unified Transit Hub"}
          </span>
          <h1 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-white">
            {lang === "bn" ? "বাস ও টোল সেবা এখন এক জায়গায়!" : "Buses & Tolls Hub Unified!"}
          </h1>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-2 leading-relaxed">
            {lang === "bn"
              ? "পদ্মা সেতু, ঢাকা এলিভেটেড এক্সপ্রেসওয়ে ও জাতীয় টোল প্লাজার লাইভ কিউ ও ভাড়ার তালিকা এখন 'বাস ট্রানজিট হাব'-এর সাথে এক জায়গায় সংযুক্ত করা হয়েছে।"
              : "Expressway ramps, Padma & Jamuna Bridge live queues and official toll rate charts are now seamlessly integrated with the Buses Hub."}
          </p>
        </div>

        <div className="pt-2">
          <Link
            href="/buses?tab=tolls"
            className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-600 to-indigo-600 hover:from-amber-700 hover:to-indigo-700 text-white py-3 px-5 text-sm font-black shadow-lg shadow-amber-600/20 active:scale-95 transition-all"
          >
            <span>{lang === "bn" ? "বাস ও টোল হাব ওপেন করুন" : "Open Buses & Tolls Hub"}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
