// components/MaintenanceWarningModal.tsx - Executive System Upgrade & Maintenance Warning Modal
"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  Wrench,
  AlertTriangle,
  X,
  Phone,
  ArrowRight,
  ShieldAlert,
  Clock,
  Sparkles,
  ExternalLink,
  HeartPulse,
} from "lucide-react";

export interface MaintenanceEventDetail {
  serviceName: string;
  reason?: string;
  estimatedTime?: string;
}

// Global dispatch helper to trigger warning modal from anywhere in the app
export function showMaintenanceWarning(serviceName: string, reason?: string, estimatedTime?: string) {
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent<MaintenanceEventDetail>("kholaache:maintenance-warning", {
        detail: { serviceName, reason, estimatedTime },
      })
    );
  }
}

export default function MaintenanceWarningModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [serviceName, setServiceName] = useState("এই সেবাটি");
  const [reason, setReason] = useState("");
  const [estimatedTime, setEstimatedTime] = useState("");

  const handleOpen = useCallback((event: Event) => {
    const customEvent = event as CustomEvent<MaintenanceEventDetail>;
    const detail = customEvent.detail;
    setServiceName(detail?.serviceName || "এই সেবাটি");
    setReason(detail?.reason || "সিস্টেম আধুনিকায়ন ও ডাটাবেজ অপ্টিমাইজেশন");
    setEstimatedTime(detail?.estimatedTime || "খুব শীঘ্রই পুনরায় সম্পূর্ণ সচল হবে");
    setIsOpen(true);
  }, []);

  useEffect(() => {
    window.addEventListener("kholaache:maintenance-warning", handleOpen);
    return () => window.removeEventListener("kholaache:maintenance-warning", handleOpen);
  }, [handleOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-in fade-in duration-200">
      {/* Dark Blurred Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 dark:bg-black/80 backdrop-blur-sm transition-opacity"
        onClick={() => setIsOpen(false)}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-lg rounded-3xl border border-amber-300/80 dark:border-amber-700/80 bg-white dark:bg-zinc-900 p-6 sm:p-7 shadow-2xl space-y-5 text-left z-10 overflow-hidden">
        {/* Ambient Top Glow Ribbon */}
        <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600" />

        {/* Top Header Row with Icon & Close Button */}
        <div className="flex items-start justify-between gap-3 pt-1">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-2xl bg-amber-500/15 border border-amber-400/40 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0 shadow-inner">
              <Wrench className="h-6 w-6 animate-spin-slow" />
            </div>
            <div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-black bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-300 border border-amber-300 dark:border-amber-800">
                <span className="h-2 w-2 rounded-full bg-amber-500 animate-pulse" />
                <span>সিস্টেম আপগ্রেড ও আধুনিকায়ন</span>
              </span>
              <h3 className="text-lg sm:text-xl font-black text-zinc-900 dark:text-white mt-1 leading-snug">
                &ldquo;{serviceName}&rdquo;-এর কাজ চলছে
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="p-1.5 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 transition-colors cursor-pointer"
            title="বন্ধ করুন"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Sincere Apology Body Message */}
        <div className="p-4 rounded-2xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-900/60 space-y-2 text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed">
          <p className="font-semibold text-amber-950 dark:text-amber-200">
            সম্মানিত নাগরিক, আপনাদের সেবার মান আরও দ্রুত, মসৃণ ও নির্ভরযোগ্য করার লক্ষ্যে এই বিভাগটির নিয়মিত আপগ্রেড ও ডাটাবেজ সুরক্ষার কাজ চলছে।
          </p>
          <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
            সাময়িক এই অসুবিধার জন্য আমরা আন্তরিকভাবে দুঃখ প্রকাশ করছি। আমাদের কারিগরি দল দ্রুততম সময়ে এটি স্বাভাবিক করতে নিরবচ্ছিন্নভাবে কাজ করে যাচ্ছে।
          </p>
        </div>

        {/* Status Highlights */}
        <div className="grid grid-cols-2 gap-2.5 text-xs">
          <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/70 dark:border-zinc-700/70">
            <span className="text-[10px] font-bold text-zinc-400 block uppercase">বর্তমান স্থিতি:</span>
            <span className="font-bold text-amber-700 dark:text-amber-400 flex items-center gap-1 mt-0.5">
              <Clock className="h-3.5 w-3.5" />
              <span>রক্ষণাবেক্ষণ চলমান</span>
            </span>
          </div>
          <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/70 dark:border-zinc-700/70">
            <span className="text-[10px] font-bold text-zinc-400 block uppercase">আনুমানিক সচল:</span>
            <span className="font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-1 mt-0.5">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{estimatedTime}</span>
            </span>
          </div>
        </div>

        {/* Emergency Alternative Help Strip */}
        <div className="space-y-2 pt-1 border-t border-zinc-100 dark:border-zinc-800">
          <span className="text-[11px] font-black text-zinc-500 uppercase tracking-wider block">
            জরুরি প্রয়োজনে বিকল্প হটলাইন (টোল-ফ্রি):
          </span>
          <div className="grid grid-cols-3 gap-2 text-center text-xs">
            <a
              href="tel:333"
              className="p-2 rounded-xl bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-900 hover:bg-teal-100 transition-colors"
            >
              <span className="text-[10px] text-teal-800 dark:text-teal-300 font-bold block">জাতীয় সেবা</span>
              <strong className="text-sm font-mono text-teal-950 dark:text-teal-200 font-black">৩৩৩</strong>
            </a>
            <a
              href="tel:16263"
              className="p-2 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 hover:bg-rose-100 transition-colors"
            >
              <span className="text-[10px] text-rose-800 dark:text-rose-300 font-bold block">স্বাস্থ্য বাতায়ন</span>
              <strong className="text-sm font-mono text-rose-950 dark:text-rose-200 font-black">১৬২৬৩</strong>
            </a>
            <a
              href="tel:999"
              className="p-2 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900 hover:bg-blue-100 transition-colors"
            >
              <span className="text-[10px] text-blue-800 dark:text-blue-300 font-bold block">জরুরি ৯৯৯</span>
              <strong className="text-sm font-mono text-blue-950 dark:text-blue-200 font-black">৯৯৯</strong>
            </a>
          </div>
        </div>

        {/* Footer Action Buttons */}
        <div className="pt-2 flex items-center justify-between gap-3">
          <Link
            href="/gov-services-jobs"
            onClick={() => setIsOpen(false)}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
          >
            <span>অন্যান্য সক্রিয় সেবা দেখুন</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>

          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="px-5 py-2.5 rounded-2xl bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-white dark:hover:bg-zinc-100 dark:text-zinc-950 text-xs font-black transition-all cursor-pointer shadow-xs active:scale-95"
          >
            বুঝেছি, ফিরে যান
          </button>
        </div>
      </div>
    </div>
  );
}
