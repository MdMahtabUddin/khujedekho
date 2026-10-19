// components/PwaInstallPrompt.tsx - High-Retention Progressive Web App Install Banner
"use client";

import React, { useState, useEffect } from "react";
import { Download, X, Smartphone, Zap, Sparkles } from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

export function PwaInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showPrompt, setShowPrompt] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    // Check if dismissed previously in this session
    const dismissed = sessionStorage.getItem("kd_pwa_dismissed");
    if (dismissed) {
      setIsDismissed(true);
      return;
    }

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setShowPrompt(true);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);

    // If running standalone (already installed), don't show
    if (window.matchMedia("(display-mode: standalone)").matches) {
      setShowPrompt(false);
    }

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) {
      // Fallback alert for iOS or non-supported browsers
      alert(
        "আপনার ব্রাউজারের মেনু (⋮ বা Share) বাটনে ট্যাপ করে 'Add to Home screen' বা 'অ্যাপ ইনস্টল করুন' সিলেক্ট করুন।"
      );
      return;
    }

    await deferredPrompt.prompt();
    const choiceResult = await deferredPrompt.userChoice;
    if (choiceResult.outcome === "accepted") {
      setShowPrompt(false);
    }
    setDeferredPrompt(null);
  };

  const handleDismiss = () => {
    setShowPrompt(false);
    setIsDismissed(true);
    sessionStorage.setItem("kd_pwa_dismissed", "true");
  };

  if (!showPrompt || isDismissed) return null;

  return (
    <aside aria-label="অ্যাপ ইনস্টল করুন" className="fixed top-16 left-0 right-0 z-40 px-3 sm:px-6 py-2 animate-in slide-in-from-top duration-300">
      <div className="mx-auto max-w-4xl rounded-2xl bg-gradient-to-r from-emerald-900 via-teal-900 to-zinc-900 p-3 sm:p-3.5 shadow-2xl border border-emerald-400/40 text-white flex items-center justify-between gap-3 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/30 border border-emerald-400/40 text-emerald-200">
            <Smartphone className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xs sm:text-sm font-black text-white">
                KhujeDekho অ্যাপ ফোনে ইনস্টল করুন
              </span>
              <span className="text-[10px] bg-emerald-500 text-white px-2 py-0.5 rounded-full font-bold">
                ফ্রি • ২ MB
              </span>
            </div>
            <p className="text-[11px] sm:text-xs text-emerald-200/90 leading-tight">
              প্লে স্টোর ছাড়াই সরাসরি ফোনে যুক্ত করুন — এক ট্যাপেই লাইভ বাস, ট্রেন ও জরুরি হাসপাতাল।
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={handleInstallClick}
            className="flex items-center gap-1 rounded-xl bg-emerald-500 hover:bg-emerald-400 active:scale-95 text-zinc-950 font-black px-3.5 py-2 text-xs shadow-md transition-all whitespace-nowrap"
          >
            <Download className="h-3.5 w-3.5" />
            <span>ইনস্টল করুন</span>
          </button>
          <button
            onClick={handleDismiss}
            className="rounded-lg p-1 text-zinc-400 hover:text-white transition-colors"
            aria-label="বাতিল"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
