"use client";

import React, { useState, useEffect } from "react";
import { Megaphone, Save, Eye, ArrowRight } from "lucide-react";
import { SectionSettings } from "@/lib/sectionSettingsTypes";

interface HeroAdControlProps {
  localSettings: SectionSettings;
  saving: boolean;
  onSaveHeroAd: (patch: Partial<SectionSettings>) => Promise<void>;
}

export default function HeroAdControl({
  localSettings,
  saving,
  onSaveHeroAd,
}: HeroAdControlProps) {
  const [active, setActive] = useState(localSettings.heroAdActive ?? false);
  const [badge, setBadge] = useState(localSettings.heroAdBadge || "বিজ্ঞাপন • Sponsored");
  const [title, setTitle] = useState(
    localSettings.heroAdTitle || "আপনার ব্র্যান্ড বা প্রতিষ্ঠানের বিজ্ঞাপন দিন KhujeDekho-তে"
  );
  const [description, setDescription] = useState(
    localSettings.heroAdDescription ||
      "প্রতিদিন হাজারো ভিজিটরের সামনে আপনার সার্ভিস, অফার বা প্রতিষ্ঠান তুলে ধরুন।"
  );
  const [imageUrl, setImageUrl] = useState(localSettings.heroAdImageUrl || "");
  const [link, setLink] = useState(localSettings.heroAdLink || "/contact");
  const [ctaText, setCtaText] = useState(localSettings.heroAdCtaText || "বিস্তারিত দেখুন");

  useEffect(() => {
    setActive(localSettings.heroAdActive ?? false);
    setBadge(localSettings.heroAdBadge || "বিজ্ঞাপন • Sponsored");
    setTitle(
      localSettings.heroAdTitle || "আপনার ব্র্যান্ড বা প্রতিষ্ঠানের বিজ্ঞাপন দিন KhujeDekho-তে"
    );
    setDescription(
      localSettings.heroAdDescription ||
        "প্রতিদিন হাজারো ভিজিটরের সামনে আপনার সার্ভিস, অফার বা প্রতিষ্ঠান তুলে ধরুন।"
    );
    setImageUrl(localSettings.heroAdImageUrl || "");
    setLink(localSettings.heroAdLink || "/contact");
    setCtaText(localSettings.heroAdCtaText || "বিস্তারিত দেখুন");
  }, [localSettings]);

  const handleSave = async () => {
    await onSaveHeroAd({
      heroAdActive: active,
      heroAdBadge: badge.trim() || "বিজ্ঞাপন • Sponsored",
      heroAdTitle: title.trim(),
      heroAdDescription: description.trim(),
      heroAdImageUrl: imageUrl.trim(),
      heroAdLink: link.trim() || "/contact",
      heroAdCtaText: ctaText.trim() || "বিস্তারিত দেখুন",
    });
  };

  return (
    <div className="space-y-5">
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-black text-zinc-900 dark:text-white flex items-center gap-2">
            <Megaphone className="h-5 w-5 text-amber-500" />
            হিরো সেকশন বিজ্ঞাপন কন্ট্রোল (Hero Sponsor Banner)
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            এখান থেকে চাইলে হোমপেজের হিরো সেকশনে স্পনসরড বিজ্ঞাপন অন/অফ ও কন্টেন্ট পরিবর্তন করতে পারবেন।
          </p>
        </div>

        <button
          type="button"
          onClick={() => setActive(!active)}
          className={`px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer shrink-0 ${
            active
              ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
              : "bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
          }`}
        >
          {active ? "✅ বিজ্ঞাপন চালু (ON)" : "⛔ বিজ্ঞাপন বন্ধ (OFF)"}
        </button>
      </div>

      {/* Form */}
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1">
              ব্যাজ টেক্সট (Badge)
            </label>
            <input
              type="text"
              value={badge}
              onChange={(e) => setBadge(e.target.value)}
              placeholder="বিজ্ঞাপন • Sponsored"
              className="w-full rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 px-3.5 py-2.5 text-xs text-zinc-900 dark:text-white focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1">
              বাটন টেক্সট (CTA Button)
            </label>
            <input
              type="text"
              value={ctaText}
              onChange={(e) => setCtaText(e.target.value)}
              placeholder="বিস্তারিত দেখুন"
              className="w-full rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 px-3.5 py-2.5 text-xs text-zinc-900 dark:text-white focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1">
              বিজ্ঞাপনের শিরোনাম (Title)
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="আপনার বিজ্ঞাপনের শিরোনাম..."
              className="w-full rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 px-3.5 py-2.5 text-xs text-zinc-900 dark:text-white focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1">
              বিবরণ (Description)
            </label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="সংক্ষিপ্ত বিবরণ বা অফার লিখুন..."
              className="w-full rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 px-3.5 py-2.5 text-xs text-zinc-900 dark:text-white focus:outline-none focus:border-emerald-500 resize-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1">
              টার্গেট লিংক (URL)
            </label>
            <input
              type="text"
              value={link}
              onChange={(e) => setLink(e.target.value)}
              placeholder="https://example.com বা /contact"
              className="w-full rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 px-3.5 py-2.5 text-xs font-mono text-zinc-900 dark:text-white focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1">
              ছবির লিংক (ঐচ্ছিক Image URL)
            </label>
            <input
              type="text"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://.../banner.jpg"
              className="w-full rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 px-3.5 py-2.5 text-xs font-mono text-zinc-900 dark:text-white focus:outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        <button
          type="button"
          disabled={saving}
          onClick={handleSave}
          className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black transition-all cursor-pointer disabled:opacity-50"
        >
          <Save className="h-4 w-4" />
          {saving ? "সংরক্ষণ হচ্ছে..." : "বিজ্ঞাপন সেটিংস সেভ করুন"}
        </button>
      </div>

      {/* Live Preview */}
      <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5 space-y-3">
        <div className="flex items-center justify-between text-xs text-zinc-400 font-bold">
          <span className="flex items-center gap-1.5">
            <Eye className="h-3.5 w-3.5 text-emerald-400" />
            লাইভ প্রিভিউ (হোমপেজের হিরো সেকশনে যেমন দেখাবে)
          </span>
          <span>{active ? "দৃশ্যমান (Visible)" : "লুকানো (Hidden)"}</span>
        </div>

        <div className="rounded-2xl border border-amber-400/30 bg-gradient-to-r from-amber-500/15 via-emerald-950/60 to-zinc-900/90 p-4 sm:p-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start sm:items-center gap-3.5 min-w-0">
              {imageUrl ? (
                <img
                  src={imageUrl}
                  alt={title}
                  className="h-14 w-20 rounded-xl object-cover border border-white/15 shrink-0"
                />
              ) : null}
              <div className="min-w-0 space-y-1">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-400/20 border border-amber-400/35 text-amber-200 text-[10px] font-black uppercase tracking-wider">
                  {badge || "বিজ্ঞাপন • Sponsored"}
                </span>
                <h3 className="text-sm sm:text-base font-black text-white truncate">{title}</h3>
                {description && <p className="text-xs text-emerald-100/80 line-clamp-2">{description}</p>}
              </div>
            </div>
            {link && (
              <span className="shrink-0 inline-flex items-center justify-center gap-1.5 rounded-xl bg-amber-400 text-zinc-950 font-black text-xs px-4 py-2.5">
                <span>{ctaText || "বিস্তারিত দেখুন"}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
