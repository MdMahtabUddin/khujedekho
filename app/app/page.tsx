"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Smartphone,
  Download,
  CheckCircle2,
  ArrowLeft,
  WifiOff,
  Zap,
  ShieldCheck,
  Share,
} from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

export default function MobileAppPage() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(display-mode: standalone)").matches) {
      setInstalled(true);
    }
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const handleInstall = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const res = await deferredPrompt.userChoice;
      if (res.outcome === "accepted") {
        setInstalled(true);
      }
      setDeferredPrompt(null);
      return;
    }
    alert(
      "আপনার ব্রাউজারের মেনু (⋮ বা Share ↑) থেকে 'Install app' বা 'Add to Home screen' অপশনে ট্যাপ করুন।"
    );
  };

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-400 hover:text-emerald-400 transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          হোমপেজে ফিরে যান
        </Link>

        <section className="rounded-3xl border border-emerald-500/25 bg-gradient-to-br from-emerald-950/60 via-zinc-900 to-zinc-950 p-6 sm:p-10 text-center space-y-5 shadow-2xl">
          <div className="mx-auto h-16 w-16 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-300">
            <Smartphone className="h-8 w-8" />
          </div>

          <div className="space-y-2">
            <span className="inline-block px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-bold">
              অফিশিয়াল মোবাইল অ্যাপ (PWA • ২ MB)
            </span>
            <h1 className="text-2xl sm:text-4xl font-black text-white">
              KhujeDekho মোবাইল অ্যাপ ইনস্টল করুন
            </h1>
            <p className="text-xs sm:text-sm text-zinc-300 max-w-xl mx-auto">
              Android, iPhone এবং Laptop/Desktop-এ মাত্র ১ ট্যাপেই ফুল-স্ক্রিন অ্যাপ হিসেবে ইনস্টল করুন—দ্রুত লোডিং ও অফলাইন হেল্পলাইনসহ।
            </p>
          </div>

          <div className="pt-2">
            {installed ? (
              <div className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-sm font-black">
                <CheckCircle2 className="h-5 w-5" />
                অ্যাপটি ইতিমধ্যে আপনার ডিভাইসে ইনস্টল করা আছে!
              </div>
            ) : (
              <button
                type="button"
                onClick={handleInstall}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 active:scale-95 text-zinc-950 font-black text-sm shadow-lg shadow-emerald-500/25 transition-all cursor-pointer"
              >
                <Download className="h-5 w-5" />
                <span>অ্যাপ ইনস্টল করুন (ফ্রি)</span>
              </button>
            )}
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/90 p-5 space-y-2">
            <Zap className="h-6 w-6 text-amber-400" />
            <h2 className="text-sm font-black text-white">সুপার-ফাস্ট ও হালকা</h2>
            <p className="text-xs text-zinc-400 leading-relaxed">
              মাত্র ২ MB সাইজ—ফোনের মেমোরি নষ্ট করে না এবং ১ সেকেন্ডের মধ্যে ওপেন হয়।
            </p>
          </div>
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/90 p-5 space-y-2">
            <WifiOff className="h-6 w-6 text-emerald-400" />
            <h2 className="text-sm font-black text-white">অফলাইন জরুরি সাপোর্ট</h2>
            <p className="text-xs text-zinc-400 leading-relaxed">
              ইন্টারনেট না থাকলেও স্বাস্থ্য, বিদ্যুৎ ও ফায়ার সার্ভিসের জরুরি নম্বরগুলো অফলাইনে কাজ করে।
            </p>
          </div>
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/90 p-5 space-y-2">
            <ShieldCheck className="h-6 w-6 text-sky-400" />
            <h2 className="text-sm font-black text-white">অটোমেটিক আপডেট</h2>
            <p className="text-xs text-zinc-400 leading-relaxed">
              প্রতিদিন বাস রুট, বাজারদর, নামাজের সময় ও চাকরির সার্কুলার নিজে থেকেই আপডেট হয়।
            </p>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/90 p-5 space-y-2.5">
            <h3 className="text-sm font-black text-white flex items-center gap-2">
              <Smartphone className="h-4 w-4 text-emerald-400" />
              Android ফোনে ইনস্টল করার নিয়ম
            </h3>
            <ol className="text-xs text-zinc-300 space-y-1.5 list-decimal list-inside">
              <li>উপরের <strong>অ্যাপ ইনস্টল করুন</strong> বাটনে ক্লিক করুন।</li>
              <li>অথবা Chrome-এর ডান কোণার <strong>⋮ মেনু → Install app / Add to Home screen</strong> চাপুন।</li>
              <li>ফোনের হোম স্ক্রিনে <strong>KhujeDekho</strong> আইকন যুক্ত হয়ে যাবে।</li>
            </ol>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/90 p-5 space-y-2.5">
            <h3 className="text-sm font-black text-white flex items-center gap-2">
              <Share className="h-4 w-4 text-sky-400" />
              iPhone / iPad (Safari)-এ ইনস্টল করার নিয়ম
            </h3>
            <ol className="text-xs text-zinc-300 space-y-1.5 list-decimal list-inside">
              <li>Safari ব্রাউজারে <strong>khujedekho.xyz/app</strong> ওপেন করুন।</li>
              <li>নিচের মাঝখানের <strong>Share (↑)</strong> বাটনে ট্যাপ করুন।</li>
              <li>নিচে স্ক্রল করে <strong>Add to Home Screen → Add</strong> চাপুন।</li>
            </ol>
          </div>
        </section>
      </div>
    </main>
  );
}
