// components/PwaInstallPrompt.tsx - High-Retention Progressive Web App Install Banner (Android, iOS & Desktop)
"use client";

import React, { useState, useEffect } from "react";
import { Download, X, Smartphone, Share } from "lucide-react";
import { usePathname } from "next/navigation";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

export function PwaInstallPrompt() {
  const pathname = usePathname();
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showPrompt, setShowPrompt] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);
  const [isIos, setIsIos] = useState(false);

  useEffect(() => {
    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as any).standalone === true;
    if (isStandalone) {
      setShowPrompt(false);
      return;
    }

    const ua = window.navigator.userAgent.toLowerCase();
    const iosDevice = /iphone|ipad|ipod/.test(ua) && !(window as any).MSStream;
    setIsIos(iosDevice);

    const dismissed = sessionStorage.getItem("kd_pwa_dismissed");
    if (dismissed) {
      setIsDismissed(true);
    } else if (iosDevice) {
      setShowPrompt(true);
    }

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      if (!sessionStorage.getItem("kd_pwa_dismissed")) {
        setShowPrompt(true);
      }
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) {
      if (isIos) {
        alert(
          "iPhone/iPad-এ অ্যাপ ইনস্টল করতে Safari-এর নিচের Share (↑) বাটনে ট্যাপ করে 'Add to Home Screen' সিলেক্ট করুন।"
        );
      } else {
        alert(
          "আপনার ব্রাউজারের মেনু (⋮) বাটনে ট্যাপ করে 'Add to Home screen' বা 'Install app' সিলেক্ট করুন।"
        );
      }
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

  // Bangla install banner stays off the English edition (/en/*).
  if (pathname === "/en" || pathname?.startsWith("/en/")) return null;
  if (!showPrompt || isDismissed) return null;

  return (
    <aside aria-label="অ্যাপ ইনস্টল করুন" className="fixed top-16 left-0 right-0 z-40 px-3 sm:px-6 py-2 animate-in slide-in-from-top duration-300">
      <div className="mx-auto max-w-4xl rounded-2xl bg-gradient-to-r from-emerald-900 via-teal-900 to-zinc-900 p-3 sm:p-3.5 shadow-2xl border border-emerald-400/40 text-white flex items-center justify-between gap-3 backdrop-blur-md">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/30 border border-emerald-400/40 text-emerald-200">
            <Smartphone className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-xs sm:text-sm font-black text-white">
                KhujeDekho অ্যাপ ফোনে ইনস্টল করুন
              </span>
              <span className="text-[10px] bg-emerald-500 text-zinc-950 px-2 py-0.5 rounded-full font-black">
                ফ্রি • ২ MB
              </span>
            </div>
            <p className="text-[11px] sm:text-xs text-emerald-200/90 leading-tight truncate">
              {isIos
                ? "Safari-র Share (↑) বাটন থেকে 'Add to Home Screen' ট্যাপ করুন।"
                : "প্লে স্টোর ছাড়াই সরাসরি ফোনে যুক্ত করুন — বাস, ট্রেন ও জরুরি সেবা।"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={handleInstallClick}
            className="flex items-center gap-1 rounded-xl bg-emerald-500 hover:bg-emerald-400 active:scale-95 text-zinc-950 font-black px-3.5 py-2 text-xs shadow-md transition-all whitespace-nowrap cursor-pointer"
          >
            {isIos ? <Share className="h-3.5 w-3.5" /> : <Download className="h-3.5 w-3.5" />}
            <span>ইনস্টল করুন</span>
          </button>
          <button
            type="button"
            onClick={handleDismiss}
            className="rounded-lg p-1.5 text-zinc-400 hover:text-white transition-colors cursor-pointer"
            aria-label="বন্ধ করুন"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
