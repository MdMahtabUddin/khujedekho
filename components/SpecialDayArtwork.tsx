// components/SpecialDayArtwork.tsx - Minimal Modern Vector Emblems for Bangladesh Special Days
"use client";

import React from "react";
import type { SpecialDayArtworkId } from "@/lib/specialDaysHelper";

export function SpecialDayArtwork({
  artwork,
  className = "h-12 w-12",
  variant = "badge",
}: {
  artwork: SpecialDayArtworkId;
  className?: string;
  variant?: "badge" | "watermark";
}) {
  const strokeOpacity = variant === "watermark" ? 0.25 : 0.95;

  switch (artwork) {
    // 14 December: Martyred Intellectuals Memorial (Brick Arch + Eternal Flame + Mourning Ribbon)
    case "intellectuals":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          {/* Memorial Brick Arch Silhouette */}
          <path
            d="M10 54V26C10 17.163 17.163 10 26 10H38C46.837 10 54 17.163 54 26V54"
            stroke="#FB7185"
            strokeWidth="2.5"
            strokeOpacity={strokeOpacity}
          />
          <line x1="6" y1="54" x2="58" y2="54" stroke="#E11D48" strokeWidth="2.5" strokeLinecap="round" strokeOpacity={strokeOpacity} />
          {/* Eternal Flame */}
          <path
            d="M32 19C32 19 39 27.5 39 33.5C39 37.366 35.866 40.5 32 40.5C28.134 40.5 25 37.366 25 33.5C25 27.5 32 19 32 19Z"
            fill="#F59E0B"
            fillOpacity={variant === "watermark" ? 0.22 : 0.9}
          />
          <path
            d="M32 26C32 26 35.5 30.2 35.5 33.5C35.5 35.433 33.933 37 32 37C30.067 37 28.5 35.433 28.5 33.5C28.5 30.2 32 26 32 26Z"
            fill="#FEF3C7"
            fillOpacity={variant === "watermark" ? 0.3 : 0.95}
          />
          {/* Candle Pillar */}
          <rect x="29" y="42" width="6" height="12" rx="1.5" fill="#F43F5E" fillOpacity={variant === "watermark" ? 0.25 : 0.85} />
        </svg>
      );

    // 16 December: Victory Day (Jatiyo Smriti Soudho 7-spire silhouette + Red Rising Sun over Green)
    case "victory":
    case "independence":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          {/* Crimson Rising Sun (Bangladesh Flag Disc) */}
          <circle
            cx="32"
            cy="33"
            r="17"
            fill="#E11D48"
            fillOpacity={variant === "watermark" ? 0.24 : 0.88}
          />
          {/* Jatiyo Smriti Soudho Geometric Spires */}
          <polygon points="32,8 25,52 39,52" fill="#10B981" fillOpacity={variant === "watermark" ? 0.35 : 0.95} />
          <polygon points="32,14 20,52 44,52" stroke="#A7F3D0" strokeWidth="1.6" strokeOpacity={strokeOpacity} fill="none" />
          <polygon points="32,22 14,52 50,52" stroke="#6EE7B7" strokeWidth="1.5" strokeOpacity={strokeOpacity} fill="none" />
          <polygon points="32,30 8,52 56,52" stroke="#34D399" strokeWidth="1.4" strokeOpacity={strokeOpacity} fill="none" />
          <line x1="6" y1="52" x2="58" y2="52" stroke="#34D399" strokeWidth="2.5" strokeLinecap="round" strokeOpacity={strokeOpacity} />
        </svg>
      );

    // 21 February: Shaheed Minar Minimalist Architecture
    case "shaheed-minar":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle cx="32" cy="34" r="15" fill="#E11D48" fillOpacity={variant === "watermark" ? 0.25 : 0.9} />
          <path d="M27 52V18L32 14L37 18V52" stroke="#F8FAFC" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" strokeOpacity={strokeOpacity} />
          <line x1="32" y1="15" x2="32" y2="52" stroke="#F8FAFC" strokeWidth="2" strokeOpacity={strokeOpacity} />
          <path d="M18 52V28H23V52" stroke="#CBD5E1" strokeWidth="2" strokeOpacity={strokeOpacity} />
          <path d="M41 52V28H46V52" stroke="#CBD5E1" strokeWidth="2" strokeOpacity={strokeOpacity} />
          <line x1="10" y1="52" x2="54" y2="52" stroke="#F43F5E" strokeWidth="2.5" strokeLinecap="round" strokeOpacity={strokeOpacity} />
        </svg>
      );

    // 14 April: Pohela Boishakh Bengali Sun & Alpona Geometric Motif
    case "boishakh":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="20" stroke="#F59E0B" strokeWidth="2" strokeDasharray="4 3" strokeOpacity={strokeOpacity} />
          <circle cx="32" cy="32" r="12" fill="#EF4444" fillOpacity={variant === "watermark" ? 0.25 : 0.9} />
          <circle cx="32" cy="32" r="6" fill="#FDE047" fillOpacity={variant === "watermark" ? 0.35 : 0.95} />
          <path
            d="M32 6V12M32 52V58M6 32H12M52 32H58M13.6 13.6L18 18M46 46L50.4 50.4M50.4 13.6L46 18M18 46L13.6 50.4"
            stroke="#FBBF24"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeOpacity={strokeOpacity}
          />
        </svg>
      );

    // Eid / Islamic Crescent & 8-Point Star
    case "crescent":
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M38 14C26.954 14 18 22.954 18 34C18 45.046 26.954 54 38 54C42.9 54 47.386 52.238 50.858 49.314C42.84 48.27 36.6 41.43 36.6 33.1C36.6 24.48 43.28 17.4 51.76 16.78C47.92 14.98 43.12 14 38 14Z"
            fill="#FBBF24"
            fillOpacity={variant === "watermark" ? 0.28 : 0.92}
          />
          <path
            d="M47 21L49.2 26.2L54.5 28L49.2 29.8L47 35L44.8 29.8L39.5 28L44.8 26.2L47 21Z"
            fill="#34D399"
            fillOpacity={variant === "watermark" ? 0.3 : 0.95}
          />
        </svg>
      );

    // Festive / Civic
    default:
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M32 10L37.5 24.5L52 30L37.5 35.5L32 50L26.5 35.5L12 30L26.5 24.5L32 10Z"
            fill="#FBBF24"
            fillOpacity={variant === "watermark" ? 0.25 : 0.9}
          />
          <circle cx="32" cy="30" r="22" stroke="#34D399" strokeWidth="1.8" strokeDasharray="3 4" strokeOpacity={strokeOpacity} />
        </svg>
      );
  }
}
