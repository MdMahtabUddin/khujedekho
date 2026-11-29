"use client";

import React, { useState, useEffect } from "react";
import { Megaphone, Save, Eye, ArrowRight, LayoutTemplate, Sparkles, PanelBottom } from "lucide-react";
import { SectionSettings } from "@/lib/sectionSettingsTypes";

interface HeroAdControlProps {
  localSettings: SectionSettings;
  saving: boolean;
  onSaveHeroAd: (patch: Partial<SectionSettings>) => Promise<void>;
}

type AdSlotKey = "hero" | "mid" | "floating";

interface SlotDraft {
  active: boolean;
  badge: string;
  title: string;
  description: string;
  imageUrl: string;
  link: string;
  ctaText: string;
}

export default function HeroAdControl({
  localSettings,
  saving,
  onSaveHeroAd,
}: HeroAdControlProps) {
  const [selectedSlot, setSelectedSlot] = useState<AdSlotKey>("hero");

  const [slots, setSlots] = useState<Record<AdSlotKey, SlotDraft>>({
    hero: {
      active: localSettings.heroAdActive ?? false,
      badge: localSettings.heroAdBadge || "বিজ্ঞাপন • Sponsored",
      title: localSettings.heroAdTitle || "আপনার ব্র্যান্ড বা প্রতিষ্ঠানের বিজ্ঞাপন দিন KhujeDekho-তে",
      description:
        localSettings.heroAdDescription ||
        "প্রতিদিন হাজারো ভিজিটরের সামনে আপনার সার্ভিস, অফার বা প্রতিষ্ঠান তুলে ধরুন।",
      imageUrl: localSettings.heroAdImageUrl || "",
      link: localSettings.heroAdLink || "/contact",
      ctaText: localSettings.heroAdCtaText || "বিস্তারিত দেখুন",
    },
    mid: {
      active: localSettings.midAdActive ?? false,
      badge: localSettings.midAdBadge || "স্পনসরড • Sponsored",
      title: localSettings.midAdTitle || "আপনার ব্যবসার প্রচার করুন KhujeDekho-তে",
      description:
        localSettings.midAdDescription ||
        "হাজারো দৈনিক ভিজিটরের কাছে পৌঁছে দিন আপনার ব্র্যান্ড ও বিশেষ অফার।",
      imageUrl: localSettings.midAdImageUrl || "",
      link: localSettings.midAdLink || "/contact",
      ctaText: localSettings.midAdCtaText || "অফার দেখুন",
    },
    floating: {
      active: localSettings.floatingAdActive ?? false,
      badge: localSettings.floatingAdBadge || "বিজ্ঞাপন",
      title: localSettings.floatingAdTitle || "বিশেষ স্পনসরড অফার",
      description: localSettings.floatingAdDescription || "KhujeDekho পার্টনার অফার দেখতে ক্লিক করুন।",
      imageUrl: localSettings.floatingAdImageUrl || "",
      link: localSettings.floatingAdLink || "/contact",
      ctaText: localSettings.floatingAdCtaText || "দেখুন",
    },
  });

  useEffect(() => {
    setSlots({
      hero: {
        active: localSettings.heroAdActive ?? false,
        badge: localSettings.heroAdBadge || "বিজ্ঞাপন • Sponsored",
        title: localSettings.heroAdTitle || "আপনার ব্র্যান্ড বা প্রতিষ্ঠানের বিজ্ঞাপন দিন KhujeDekho-তে",
        description:
          localSettings.heroAdDescription ||
          "প্রতিদিন হাজারো ভিজিটরের সামনে আপনার সার্ভিস, অফার বা প্রতিষ্ঠান তুলে ধরুন।",
        imageUrl: localSettings.heroAdImageUrl || "",
        link: localSettings.heroAdLink || "/contact",
        ctaText: localSettings.heroAdCtaText || "বিস্তারিত দেখুন",
      },
      mid: {
        active: localSettings.midAdActive ?? false,
        badge: localSettings.midAdBadge || "স্পনসরড • Sponsored",
        title: localSettings.midAdTitle || "আপনার ব্যবসার প্রচার করুন KhujeDekho-তে",
        description:
          localSettings.midAdDescription ||
          "হাজারো দৈনিক ভিজিটরের কাছে পৌঁছে দিন আপনার ব্র্যান্ড ও বিশেষ অফার।",
        imageUrl: localSettings.midAdImageUrl || "",
        link: localSettings.midAdLink || "/contact",
        ctaText: localSettings.midAdCtaText || "অফার দেখুন",
      },
      floating: {
        active: localSettings.floatingAdActive ?? false,
        badge: localSettings.floatingAdBadge || "বিজ্ঞাপন",
        title: localSettings.floatingAdTitle || "বিশেষ স্পনসরড অফার",
        description: localSettings.floatingAdDescription || "KhujeDekho পার্টনার অফার দেখতে ক্লিক করুন।",
        imageUrl: localSettings.floatingAdImageUrl || "",
        link: localSettings.floatingAdLink || "/contact",
        ctaText: localSettings.floatingAdCtaText || "দেখুন",
      },
    });
  }, [localSettings]);

  const current = slots[selectedSlot];

  const updateCurrent = (patch: Partial<SlotDraft>) => {
    setSlots((prev) => ({
      ...prev,
      [selectedSlot]: { ...prev[selectedSlot], ...patch },
    }));
  };

  const handleSaveAll = async () => {
    await onSaveHeroAd({
      heroAdActive: slots.hero.active,
      heroAdBadge: slots.hero.badge.trim() || "বিজ্ঞাপন • Sponsored",
      heroAdTitle: slots.hero.title.trim(),
      heroAdDescription: slots.hero.description.trim(),
      heroAdImageUrl: slots.hero.imageUrl.trim(),
      heroAdLink: slots.hero.link.trim() || "/contact",
      heroAdCtaText: slots.hero.ctaText.trim() || "বিস্তারিত দেখুন",

      midAdActive: slots.mid.active,
      midAdBadge: slots.mid.badge.trim() || "স্পনসরড • Sponsored",
      midAdTitle: slots.mid.title.trim(),
      midAdDescription: slots.mid.description.trim(),
      midAdImageUrl: slots.mid.imageUrl.trim(),
      midAdLink: slots.mid.link.trim() || "/contact",
      midAdCtaText: slots.mid.ctaText.trim() || "অফার দেখুন",

      floatingAdActive: slots.floating.active,
      floatingAdBadge: slots.floating.badge.trim() || "বিজ্ঞাপন",
      floatingAdTitle: slots.floating.title.trim(),
      floatingAdDescription: slots.floating.description.trim(),
      floatingAdImageUrl: slots.floating.imageUrl.trim(),
      floatingAdLink: slots.floating.link.trim() || "/contact",
      floatingAdCtaText: slots.floating.ctaText.trim() || "দেখুন",
    });
  };

  const slotMeta: Array<{ key: AdSlotKey; label: string; sub: string; icon: typeof Megaphone }> = [
    { key: "hero", label: "১. হিরো ব্যানার", sub: "হোমপেজের একদম উপরে", icon: Sparkles },
    { key: "mid", label: "২. পেজ মিড-ব্যানার", sub: "হোমপেজের নিচে বড় কার্ড", icon: LayoutTemplate },
    { key: "floating", label: "৩. ফ্লোটিং কর্নার কার্ড", sub: "সব পেজের বাম কোণায়", icon: PanelBottom },
  ];

  return (
    <div className="space-y-5">
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-black text-zinc-900 dark:text-white flex items-center gap-2">
            <Megaphone className="h-5 w-5 text-amber-500" />
            বিজ্ঞাপন ও স্পনসর ম্যানেজার (৩টি প্লেসমেন্ট)
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            হিরো ব্যানার, মিড-পেজ ব্যানার এবং ফ্লোটিং কর্নার কার্ড—তিনটি জায়গায় আলাদা বা একসাথে বিজ্ঞাপন দেখান।
          </p>
        </div>

        <button
          type="button"
          onClick={() => updateCurrent({ active: !current.active })}
          className={`px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer shrink-0 ${
            current.active
              ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
              : "bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
          }`}
        >
          {current.active ? "✅ এই স্লট চালু (ON)" : "⛔ এই স্লট বন্ধ (OFF)"}
        </button>
      </div>

      {/* 3 Slot Selector */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {slotMeta.map((s) => {
          const Icon = s.icon;
          const isSelected = selectedSlot === s.key;
          const isOn = slots[s.key].active;
          return (
            <button
              key={s.key}
              type="button"
              onClick={() => setSelectedSlot(s.key)}
              className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between gap-2 ${
                isSelected
                  ? "bg-emerald-600 text-white border-emerald-600 shadow-md"
                  : "bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 border-zinc-200 dark:border-zinc-800 hover:border-emerald-500/40"
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <Icon className="h-4 w-4 shrink-0" />
                <div className="min-w-0">
                  <div className="text-xs font-black truncate">{s.label}</div>
                  <div className={`text-[10px] truncate ${isSelected ? "text-emerald-100" : "text-zinc-500"}`}>
                    {s.sub}
                  </div>
                </div>
              </div>
              <span
                className={`text-[9px] font-black px-2 py-0.5 rounded-full shrink-0 ${
                  isOn
                    ? "bg-amber-400 text-zinc-950"
                    : isSelected
                      ? "bg-white/20 text-white"
                      : "bg-zinc-100 dark:bg-zinc-800 text-zinc-500"
                }`}
              >
                {isOn ? "ON" : "OFF"}
              </span>
            </button>
          );
        })}
      </div>

      {/* Editor Form */}
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1">
              ব্যাজ টেক্সট (Badge)
            </label>
            <input
              type="text"
              value={current.badge}
              onChange={(e) => updateCurrent({ badge: e.target.value })}
              className="w-full rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 px-3.5 py-2.5 text-xs text-zinc-900 dark:text-white focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1">
              বাটন টেক্সট (CTA Button)
            </label>
            <input
              type="text"
              value={current.ctaText}
              onChange={(e) => updateCurrent({ ctaText: e.target.value })}
              className="w-full rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 px-3.5 py-2.5 text-xs text-zinc-900 dark:text-white focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1">
              বিজ্ঞাপনের শিরোনাম (Title)
            </label>
            <input
              type="text"
              value={current.title}
              onChange={(e) => updateCurrent({ title: e.target.value })}
              className="w-full rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 px-3.5 py-2.5 text-xs text-zinc-900 dark:text-white focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1">
              বিবরণ (Description)
            </label>
            <textarea
              rows={2}
              value={current.description}
              onChange={(e) => updateCurrent({ description: e.target.value })}
              className="w-full rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 px-3.5 py-2.5 text-xs text-zinc-900 dark:text-white focus:outline-none focus:border-emerald-500 resize-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1">
              টার্গেট লিংক (URL)
            </label>
            <input
              type="text"
              value={current.link}
              onChange={(e) => updateCurrent({ link: e.target.value })}
              className="w-full rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 px-3.5 py-2.5 text-xs font-mono text-zinc-900 dark:text-white focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1">
              ছবির লিংক (ঐচ্ছিক Image URL)
            </label>
            <input
              type="text"
              value={current.imageUrl}
              onChange={(e) => updateCurrent({ imageUrl: e.target.value })}
              placeholder="https://.../banner.jpg"
              className="w-full rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 px-3.5 py-2.5 text-xs font-mono text-zinc-900 dark:text-white focus:outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        <button
          type="button"
          disabled={saving}
          onClick={handleSaveAll}
          className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black transition-all cursor-pointer disabled:opacity-50"
        >
          <Save className="h-4 w-4" />
          {saving ? "সংরক্ষণ হচ্ছে..." : "সব বিজ্ঞাপন সেটিংস সেভ করুন"}
        </button>
      </div>

      {/* Live Preview */}
      <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5 space-y-3">
        <div className="flex items-center justify-between text-xs text-zinc-400 font-bold">
          <span className="flex items-center gap-1.5">
            <Eye className="h-3.5 w-3.5 text-emerald-400" />
            লাইভ প্রিভিউ ({slotMeta.find((s) => s.key === selectedSlot)?.label})
          </span>
          <span>{current.active ? "দৃশ্যমান (Visible)" : "লুকানো (Hidden)"}</span>
        </div>

        <div className="rounded-2xl border border-amber-400/30 bg-gradient-to-r from-amber-500/15 via-emerald-950/60 to-zinc-900/90 p-4 sm:p-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start sm:items-center gap-3.5 min-w-0">
              {current.imageUrl ? (
                <img
                  src={current.imageUrl}
                  alt={current.title}
                  className="h-14 w-20 rounded-xl object-cover border border-white/15 shrink-0"
                />
              ) : null}
              <div className="min-w-0 space-y-1">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-400/20 border border-amber-400/35 text-amber-200 text-[10px] font-black uppercase tracking-wider">
                  {current.badge}
                </span>
                <h3 className="text-sm sm:text-base font-black text-white truncate">{current.title}</h3>
                {current.description && (
                  <p className="text-xs text-emerald-100/80 line-clamp-2">{current.description}</p>
                )}
              </div>
            </div>
            {current.link && (
              <span className="shrink-0 inline-flex items-center justify-center gap-1.5 rounded-xl bg-amber-400 text-zinc-950 font-black text-xs px-4 py-2.5">
                <span>{current.ctaText}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
