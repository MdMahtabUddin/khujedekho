// components/LayoutPreferencesModal.tsx - User Layout & Theme Customization Modal (International Standard)
"use client";

import React from "react";
import { useLanguage } from "./LanguageContext";
import { useThemeAndLayout, ThemeMode, LayoutDensity, CardColumnPref, UiScalePref } from "./ThemeAndLayoutContext";
import {
  Sun,
  Moon,
  Laptop,
  Check,
  RotateCcw,
  X,
  Sliders,
  LayoutGrid,
  List,
  Type,
  Sparkles,
  Radio,
  Eye,
  Layers,
} from "lucide-react";

export function LayoutPreferencesModal() {
  const { lang } = useLanguage();
  const {
    theme,
    resolvedTheme,
    setTheme,
    layoutPrefs,
    updateLayoutPrefs,
    resetLayoutPrefs,
    isLayoutModalOpen,
    setIsLayoutModalOpen,
  } = useThemeAndLayout();

  if (!isLayoutModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-150">
      <div
        className="relative w-full max-w-xl max-h-[92vh] overflow-y-auto rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200/90 dark:border-zinc-800 shadow-2xl p-4 sm:p-6 space-y-5 text-zinc-900 dark:text-zinc-100 animate-in zoom-in-95 duration-150"
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-3.5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-md shadow-emerald-500/25">
              <Sliders className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black tracking-tight flex items-center gap-2">
                <span>{lang === "bn" ? "থিম ও ডিসপ্লে লেআউট পছন্দ" : "Theme & Display Layout Settings"}</span>
                <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
                  {lang === "bn" ? "কাস্টমাইজ করুন" : "Custom"}
                </span>
              </h2>
              <p className="text-[11px] sm:text-xs text-zinc-500 dark:text-zinc-400">
                {lang === "bn"
                  ? "আপনার চোখের আরাম ও পছন্দ অনুযায়ী ওয়েবসাইটের থিম ও লেআউট সাজিয়ে নিন"
                  : "Personalize the website appearance, theme, spacing, and view mode"}
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsLayoutModalOpen(false)}
            className="p-1.5 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* 1. Theme Mode Switcher */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-black uppercase text-zinc-700 dark:text-zinc-300 tracking-wider flex items-center gap-1.5">
              <Sun className="h-3.5 w-3.5 text-amber-500" />
              <span>{lang === "bn" ? "থিম মোড (Color Theme)" : "Color Theme"}</span>
            </label>
            <span className="text-[11px] text-zinc-400 font-bold">
              {theme === "light"
                ? lang === "bn"
                  ? "☀️ লাইট মোড সক্রিয়"
                  : "☀️ Light Active"
                : theme === "dark"
                ? lang === "bn"
                  ? "🌙 ডার্ক মোড সক্রিয়"
                  : "🌙 Dark Active"
                : lang === "bn"
                ? "💻 সিস্টেম সিঙ্ক"
                : "💻 System Sync"}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
            {/* Light Mode */}
            <button
              type="button"
              onClick={() => setTheme("light")}
              className={`flex flex-col items-center justify-center gap-1.5 p-3 rounded-2xl border text-center transition-all cursor-pointer ${
                theme === "light"
                  ? "border-amber-500 bg-amber-50/70 dark:bg-amber-950/30 text-amber-950 dark:text-amber-200 shadow-xs ring-2 ring-amber-500/30 font-black"
                  : "border-zinc-200 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-850/60 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-bold"
              }`}
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-500 text-white shadow-xs">
                <Sun className="h-4 w-4" />
              </div>
              <span className="text-xs">{lang === "bn" ? "লাইট মোড" : "Light"}</span>
              <span className="text-[9.5px] text-zinc-400">{lang === "bn" ? "দিনের জন্য" : "Daytime"}</span>
            </button>

            {/* Dark Mode */}
            <button
              type="button"
              onClick={() => setTheme("dark")}
              className={`flex flex-col items-center justify-center gap-1.5 p-3 rounded-2xl border text-center transition-all cursor-pointer ${
                theme === "dark"
                  ? "border-indigo-500 bg-indigo-50/70 dark:bg-indigo-950/40 text-indigo-950 dark:text-indigo-200 shadow-xs ring-2 ring-indigo-500/30 font-black"
                  : "border-zinc-200 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-850/60 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-bold"
              }`}
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-xs">
                <Moon className="h-4 w-4" />
              </div>
              <span className="text-xs">{lang === "bn" ? "ডার্ক মোড" : "Dark"}</span>
              <span className="text-[9.5px] text-zinc-400">{lang === "bn" ? "রাতের জন্য" : "Nighttime"}</span>
            </button>

            {/* System Auto */}
            <button
              type="button"
              onClick={() => setTheme("system")}
              className={`flex flex-col items-center justify-center gap-1.5 p-3 rounded-2xl border text-center transition-all cursor-pointer ${
                theme === "system"
                  ? "border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-200 shadow-xs ring-2 ring-emerald-500/30 font-black"
                  : "border-zinc-200 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-850/60 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-bold"
              }`}
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-zinc-800 dark:bg-zinc-700 text-white shadow-xs">
                <Laptop className="h-4 w-4" />
              </div>
              <span className="text-xs">{lang === "bn" ? "সিস্টেম অনুযায়ী" : "System Auto"}</span>
              <span className="text-[9.5px] text-zinc-400">{lang === "bn" ? "স্বয়ংক্রিয়" : "Device match"}</span>
            </button>
          </div>
        </div>

        {/* 2. Display Density (ঘনত্ব) */}
        <div className="space-y-2 pt-2 border-t border-zinc-100 dark:border-zinc-800">
          <label className="text-xs font-black uppercase text-zinc-700 dark:text-zinc-300 tracking-wider flex items-center gap-1.5">
            <Layers className="h-3.5 w-3.5 text-teal-500" />
            <span>{lang === "bn" ? "লেআউট ঘনত্ব ও স্পেসিং (Spacing Density)" : "Display Spacing Density"}</span>
          </label>

          <div className="grid grid-cols-3 gap-2">
            {[
              {
                id: "compact" as LayoutDensity,
                titleBn: "কমপ্যাক্ট (Compact)",
                descBn: "বেশি তথ্য, কম স্ক্রোলিং",
                titleEn: "Compact",
              },
              {
                id: "standard" as LayoutDensity,
                titleBn: "স্ট্যান্ডার্ড (Default)",
                descBn: "ভারসাম্যপূর্ণ আরামদায়ক",
                titleEn: "Standard",
              },
              {
                id: "spacious" as LayoutDensity,
                titleBn: "প্রশস্ত (Spacious)",
                descBn: "বড় কার্ড ও খোলামেলা",
                titleEn: "Spacious",
              },
            ].map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => updateLayoutPrefs({ density: d.id })}
                className={`p-2.5 rounded-2xl border text-left transition-all cursor-pointer ${
                  layoutPrefs.density === d.id
                    ? "border-emerald-600 bg-emerald-50/70 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 ring-2 ring-emerald-500/30 font-black"
                    : "border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-bold"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs">{lang === "bn" ? d.titleBn : d.titleEn}</span>
                  {layoutPrefs.density === d.id && <Check className="h-3.5 w-3.5 text-emerald-600 shrink-0" />}
                </div>
                <span className="text-[10px] text-zinc-400 block mt-0.5">{d.descBn}</span>
              </button>
            ))}
          </div>
        </div>

        {/* 3. Card View Style */}
        <div className="space-y-2 pt-2 border-t border-zinc-100 dark:border-zinc-800">
          <label className="text-xs font-black uppercase text-zinc-700 dark:text-zinc-300 tracking-wider flex items-center gap-1.5">
            <LayoutGrid className="h-3.5 w-3.5 text-sky-500" />
            <span>{lang === "bn" ? "ভিউ স্টাইল (View Mode)" : "Card View Mode"}</span>
          </label>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => updateLayoutPrefs({ cardColumns: "auto" })}
              className={`p-2.5 rounded-2xl border flex items-center gap-2.5 text-left transition-all cursor-pointer ${
                layoutPrefs.cardColumns !== "list"
                  ? "border-sky-500 bg-sky-50/70 dark:bg-sky-950/40 text-sky-950 dark:text-sky-200 ring-2 ring-sky-500/30 font-black"
                  : "border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-bold"
              }`}
            >
              <LayoutGrid className="h-4 w-4 text-sky-600 shrink-0" />
              <div>
                <span className="text-xs block">{lang === "bn" ? "রেসপনসিভ গ্রিড কার্ড" : "Responsive Grid"}</span>
                <span className="text-[10px] text-zinc-400">{lang === "bn" ? "আধুনিক ভিজ্যুয়াল ভিউ" : "Standard 2-4 cols"}</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => updateLayoutPrefs({ cardColumns: "list" })}
              className={`p-2.5 rounded-2xl border flex items-center gap-2.5 text-left transition-all cursor-pointer ${
                layoutPrefs.cardColumns === "list"
                  ? "border-sky-500 bg-sky-50/70 dark:bg-sky-950/40 text-sky-950 dark:text-sky-200 ring-2 ring-sky-500/30 font-black"
                  : "border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-bold"
              }`}
            >
              <List className="h-4 w-4 text-sky-600 shrink-0" />
              <div>
                <span className="text-xs block">{lang === "bn" ? "কমপ্যাক্ট লিস্ট ভিউ" : "List View"}</span>
                <span className="text-[10px] text-zinc-400">{lang === "bn" ? "এক লাইনের কন্ডেন্সড তালিকা" : "Single column feed"}</span>
              </div>
            </button>
          </div>
        </div>

        {/* 4. Font & Text Scaling */}
        <div className="space-y-2 pt-2 border-t border-zinc-100 dark:border-zinc-800">
          <label className="text-xs font-black uppercase text-zinc-700 dark:text-zinc-300 tracking-wider flex items-center gap-1.5">
            <Type className="h-3.5 w-3.5 text-purple-500" />
            <span>{lang === "bn" ? "ফন্ট সাইজ ও টেক্সট স্কেল (Text Size)" : "Font & UI Scale"}</span>
          </label>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => updateLayoutPrefs({ uiScale: "normal" })}
              className={`p-2.5 rounded-2xl border text-left transition-all cursor-pointer ${
                layoutPrefs.uiScale === "normal"
                  ? "border-purple-500 bg-purple-50/70 dark:bg-purple-950/40 text-purple-950 dark:text-purple-200 ring-2 ring-purple-500/30 font-black"
                  : "border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-bold"
              }`}
            >
              <span className="text-xs block">{lang === "bn" ? "স্বাভাবিক সাইজ (১০০%)" : "Normal (100%)"}</span>
              <span className="text-[10px] text-zinc-400">{lang === "bn" ? "ডিফল্ট স্ট্যান্ডার্ড টেক্সট" : "Default reading scale"}</span>
            </button>

            <button
              type="button"
              onClick={() => updateLayoutPrefs({ uiScale: "large" })}
              className={`p-2.5 rounded-2xl border text-left transition-all cursor-pointer ${
                layoutPrefs.uiScale === "large"
                  ? "border-purple-500 bg-purple-50/70 dark:bg-purple-950/40 text-purple-950 dark:text-purple-200 ring-2 ring-purple-500/30 font-black"
                  : "border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-bold"
              }`}
            >
              <span className="text-xs block font-bold">{lang === "bn" ? "বড় ও স্পষ্ট (১০৫%)" : "Large & Clear (105%)"}</span>
              <span className="text-[10px] text-zinc-400">{lang === "bn" ? "সহজে পড়ার জন্য স্পষ্ট" : "Enhanced readability"}</span>
            </button>
          </div>
        </div>

        {/* 5. Default Homepage Section */}
        <div className="space-y-2 pt-2 border-t border-zinc-100 dark:border-zinc-800">
          <label className="text-xs font-black uppercase text-zinc-700 dark:text-zinc-300 tracking-wider flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-emerald-500" />
            <span>{lang === "bn" ? "হোমপেজের পছন্দের ডিফল্ট সেকশন" : "Default Starting Home Tab"}</span>
          </label>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {[
              { id: "jobs", labelBn: "🏛️ সরকারি সেবা ও চাকরি" },
              { id: "bajaar", labelBn: "🛒 কাঁচাবাজার ও নিত্যপণ্য" },
              { id: "directory", labelBn: "🏢 নাগরিক ডিরেক্টরি" },
              { id: "health", labelBn: "🏥 জরুরি স্বাস্থ্য" },
              { id: "transit", labelBn: "🚌 পরিবহন ও রুট" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => updateLayoutPrefs({ defaultHomeTab: tab.id })}
                className={`p-2 rounded-xl border text-left text-xs transition-all cursor-pointer truncate ${
                  layoutPrefs.defaultHomeTab === tab.id
                    ? "border-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200 font-black"
                    : "border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 font-bold hover:bg-zinc-50"
                }`}
              >
                {tab.labelBn}
              </button>
            ))}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between pt-3 border-t border-zinc-100 dark:border-zinc-800">
          <button
            type="button"
            onClick={resetLayoutPrefs}
            className="inline-flex items-center gap-1 text-xs text-zinc-500 hover:text-rose-600 dark:hover:text-rose-400 font-bold transition-colors cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{lang === "bn" ? "ডিফল্ট রিসেট" : "Reset Defaults"}</span>
          </button>

          <button
            type="button"
            onClick={() => setIsLayoutModalOpen(false)}
            className="px-5 py-2 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-500 hover:to-teal-600 text-white text-xs font-black shadow-md shadow-emerald-700/25 active:scale-95 transition-all cursor-pointer"
          >
            {lang === "bn" ? "সংরক্ষণ করুন ও বন্ধ" : "Done & Apply"}
          </button>
        </div>
      </div>
    </div>
  );
}
