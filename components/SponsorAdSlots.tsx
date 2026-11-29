"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowRight, X, Sparkles } from "lucide-react";
import { useSectionSettings } from "@/components/SectionSettingsContext";

export function MidSponsorBanner() {
  const { settings } = useSectionSettings();
  if (!settings.midAdActive) return null;

  const isExternal = (settings.midAdLink || "").startsWith("http");

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 my-6">
      <div className="rounded-3xl border border-amber-400/35 bg-gradient-to-r from-zinc-900 via-emerald-950/80 to-zinc-900 p-5 sm:p-6 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-4 min-w-0">
            {settings.midAdImageUrl ? (
              <img
                src={settings.midAdImageUrl}
                alt={settings.midAdTitle || "Sponsored"}
                className="h-16 w-24 sm:h-20 sm:w-32 rounded-2xl object-cover border border-white/15 shrink-0"
              />
            ) : (
              <div className="h-14 w-14 rounded-2xl bg-amber-400/15 border border-amber-400/30 flex items-center justify-center shrink-0">
                <Sparkles className="h-6 w-6 text-amber-300" />
              </div>
            )}

            <div className="min-w-0 space-y-1">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-amber-400/20 border border-amber-400/35 text-amber-200 text-[10px] font-black uppercase tracking-wider">
                {settings.midAdBadge || "স্পনসরড • Sponsored"}
              </span>
              <h3 className="text-base sm:text-lg font-black text-white leading-snug">
                {settings.midAdTitle || "স্পনসরড বিজ্ঞাপন"}
              </h3>
              {settings.midAdDescription && (
                <p className="text-xs sm:text-sm text-zinc-300 line-clamp-2">
                  {settings.midAdDescription}
                </p>
              )}
            </div>
          </div>

          {settings.midAdLink && (
            <a
              href={settings.midAdLink}
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noopener noreferrer sponsored" : undefined}
              className="shrink-0 inline-flex items-center justify-center gap-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-zinc-950 font-black text-xs sm:text-sm px-5 py-3 transition-all shadow-md"
            >
              <span>{settings.midAdCtaText || "অফার দেখুন"}</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

export function FloatingSponsorCard() {
  const { settings } = useSectionSettings();
  const pathname = usePathname();
  const [dismissed, setDismissed] = useState(false);

  if (!settings.floatingAdActive || dismissed) return null;
  if (
    pathname?.startsWith("/sentu") ||
    pathname?.startsWith("/admin") ||
    pathname?.startsWith("/login")
  ) {
    return null;
  }

  const isExternal = (settings.floatingAdLink || "").startsWith("http");

  return (
    <div className="fixed bottom-20 md:bottom-5 left-4 z-40 w-[calc(100vw-2rem)] max-w-xs rounded-2xl border border-amber-400/35 bg-zinc-950/95 backdrop-blur-xl p-3.5 shadow-2xl">
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="বিজ্ঞাপন বন্ধ করুন"
        className="absolute top-2 right-2 p-1 rounded-full text-zinc-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
      >
        <X className="h-3.5 w-3.5" />
      </button>

      <div className="flex items-start gap-3 pr-5">
        {settings.floatingAdImageUrl ? (
          <img
            src={settings.floatingAdImageUrl}
            alt={settings.floatingAdTitle || "Sponsored"}
            className="h-12 w-12 rounded-xl object-cover border border-white/15 shrink-0"
          />
        ) : null}
        <div className="min-w-0 space-y-1">
          <span className="inline-block px-2 py-0.2 rounded-full bg-amber-400/20 text-amber-300 text-[9px] font-black uppercase tracking-wider">
            {settings.floatingAdBadge || "বিজ্ঞাপন"}
          </span>
          <h4 className="text-xs font-black text-white leading-snug line-clamp-1">
            {settings.floatingAdTitle || "স্পনসরড অফার"}
          </h4>
          {settings.floatingAdDescription && (
            <p className="text-[11px] text-zinc-300 line-clamp-2 leading-snug">
              {settings.floatingAdDescription}
            </p>
          )}
        </div>
      </div>

      {settings.floatingAdLink && (
        <a
          href={settings.floatingAdLink}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer sponsored" : undefined}
          className="mt-2.5 w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-zinc-950 font-black text-[11px] py-2 transition-colors"
        >
          <span>{settings.floatingAdCtaText || "দেখুন"}</span>
          <ArrowRight className="h-3 w-3" />
        </a>
      )}
    </div>
  );
}
