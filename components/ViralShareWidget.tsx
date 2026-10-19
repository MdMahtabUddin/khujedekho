// components/ViralShareWidget.tsx - 1-Click Viral Growth & Social Referral Engine
"use client";

import React, { useState } from "react";
import {
  Share2,
  X,
  Copy,
  Check,
  MessageCircle,
  Send,
  Sparkles,
  Smartphone,
  Download,
} from "lucide-react";

export function ViralShareWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const shareUrl = "https://khujedekho.vercel.app/";
  const shareText =
    "বাংলাদেশের সব বাস রুট, ট্রেনের টিকিট, লঞ্চ, বিদ্যুৎ লোডশেডিং সময় আর ২৮টি জেলার হাসপাতাল ও জরুরি নম্বর এক ক্লিকেই দেখুন KhujeDekho-তে! যাওয়ার আগে দেখে নিন:";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`${shareText}\n${shareUrl}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback
    }
  };

  const shareToWhatsApp = () => {
    const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(
      `${shareText}\n👉 ${shareUrl}`
    )}`;
    window.open(url, "_blank");
  };

  const shareToFacebook = () => {
    const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
      shareUrl
    )}&quote=${encodeURIComponent(shareText)}`;
    window.open(url, "_blank");
  };

  const shareToMessenger = () => {
    // Messenger web share
    const url = `https://www.facebook.com/dialog/send?link=${encodeURIComponent(
      shareUrl
    )}&app_id=291494419107518&redirect_uri=${encodeURIComponent(shareUrl)}`;
    window.open(url, "_blank");
  };

  const shareNative = async () => {
    if (typeof navigator !== "undefined" && "share" in navigator) {
      try {
        await navigator.share({
          title: "KhujeDekho - সঠিক সময়ে সঠিক ঠিকানায়",
          text: shareText,
          url: shareUrl,
        });
      } catch {
        // User cancelled or unsupported
      }
    } else {
      setIsOpen(true);
    }
  };

  return (
    <>
      {/* Floating Share Pill (Sticky bottom right) */}
      <div className="fixed bottom-20 sm:bottom-6 right-4 sm:right-6 z-40">
        <button
          onClick={() => {
            if (typeof navigator !== "undefined" && "share" in navigator && window.innerWidth < 640) {
              shareNative();
            } else {
              setIsOpen(true);
            }
          }}
          className="group relative flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 text-white px-4 py-2.5 shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 transition-all border border-emerald-400/40 backdrop-blur-md"
          aria-label="শেয়ার করুন"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-300 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-400" />
          </span>

          <Share2 className="h-4 w-4 text-emerald-100 group-hover:rotate-12 transition-transform" />
          <span className="text-xs font-black tracking-tight whitespace-nowrap">
            বন্ধুদের শেয়ার করুন
          </span>
          <span className="text-[10px] bg-white/20 px-1.5 py-0.5 rounded-full font-bold">
            🚀 ভাইরাল
          </span>
        </button>
      </div>

      {/* Share Modal Dialog */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="relative w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-5">
            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute right-4 top-4 rounded-full p-2 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-800 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Header */}
            <div className="text-center space-y-1.5 pt-2">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 text-white shadow-md shadow-emerald-500/20 mx-auto">
                <Sparkles className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-black text-zinc-900 dark:text-zinc-100">
                KhujeDekho বন্ধুদের সাথে শেয়ার করুন
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-xs mx-auto">
                বাস, ট্রেন, লোডশেডিং সময় ও জরুরি হাসপাতাল — প্রতিদিনের নাগরিক তথ্যে সবাইকে সহযোগিতা করুন।
              </p>
            </div>

            {/* Quick 1-Tap Social Buttons */}
            <div className="grid grid-cols-2 gap-3">
              {/* WhatsApp */}
              <button
                onClick={shareToWhatsApp}
                className="flex items-center justify-center gap-2 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white p-3 text-xs font-bold shadow-md hover:scale-[1.02] active:scale-95 transition-all"
              >
                <MessageCircle className="h-4 w-4" />
                <span>হোয়াটসঅ্যাপে পাঠান</span>
              </button>

              {/* Facebook */}
              <button
                onClick={shareToFacebook}
                className="flex items-center justify-center gap-2 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white p-3 text-xs font-bold shadow-md hover:scale-[1.02] active:scale-95 transition-all"
              >
                <svg className="h-4 w-4 fill-current shrink-0" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                <span>ফেসবুক শেয়ার</span>
              </button>
            </div>

            {/* Copy Link Input Bar */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-zinc-500 uppercase tracking-wider block">
                ওয়েবসাইট লিংক কপি করুন:
              </label>
              <div className="flex items-center gap-2 rounded-2xl bg-zinc-100 dark:bg-zinc-800 p-2 border border-zinc-200 dark:border-zinc-700">
                <input
                  type="text"
                  readOnly
                  value={shareUrl}
                  className="w-full bg-transparent px-2 text-xs font-mono font-bold text-zinc-800 dark:text-zinc-200 focus:outline-hidden truncate"
                />
                <button
                  onClick={handleCopy}
                  className={`shrink-0 flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition-all ${
                    copied
                      ? "bg-emerald-600 text-white"
                      : "bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 hover:opacity-90"
                  }`}
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>কপি হয়েছে!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>কপি করুন</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Community Growth Message */}
            <div className="rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 p-3 border border-emerald-200 dark:border-emerald-800 text-[11px] text-emerald-800 dark:text-emerald-300">
              💡 <strong>টিপস:</strong> আপনার এলাকার ফেসবুক গ্রুপ ও ট্রাভেল গ্রুপে শেয়ার করলে হাজারো নাগরিক সঠিক সময়ে সঠিক তথ্য পেয়ে উপকৃত হবেন।
            </div>
          </div>
        </div>
      )}
    </>
  );
}
