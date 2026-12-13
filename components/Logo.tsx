// components/Logo.tsx - Official KhujeDekho Identity (only “dekho” slowly cycles colour)
// Visual Motif: Precision Location Pin + Search Magnifier + Live 12-Dot Clock Dial ("সঠিক সময়ে সঠিক ঠিকানায়")
"use client";

import React, { useId } from "react";
import Link from "next/link";

interface LogoProps {
  size?: "sm" | "md" | "lg" | "xl" | "hero";
  showTagline?: boolean;
  iconOnly?: boolean;
  className?: string;
  asLink?: boolean;
  variant?: "default" | "dark" | "light" | "white" | "hero";
  /** @deprecated Kept for caller compatibility; the logo no longer follows the rotating civic theme. */
  overrideThemeIndex?: number;
}

export function Logo({
  size = "md",
  showTagline = true,
  iconOnly = false,
  className = "",
  asLink = true,
  variant = "default",
  overrideThemeIndex,
}: LogoProps) {
  const uid = useId().replace(/:/g, "");
  void overrideThemeIndex;

  const iconSizes = {
    sm: "h-8 w-7",
    md: "h-10 w-8.5",
    lg: "h-12 w-10",
    xl: "h-16 w-14",
    hero: "h-20 w-17 sm:h-24 sm:w-20",
  };

  const textSizes = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-2xl",
    xl: "text-3xl",
    hero: "text-3xl sm:text-4xl lg:text-5xl",
  };

  // Tagline stays noticeably smaller than the “khujedekho” wordmark.
  const taglineSizes = {
    sm: "text-[7px]",
    md: "text-[8px]",
    lg: "text-[9px]",
    xl: "text-[10px] sm:text-[11px]",
    hero: "text-[10px] sm:text-xs md:text-sm",
  };

  const isDark = variant === "dark" || variant === "white" || variant === "hero";

  const content = (
    <div className={`group flex items-center gap-2.5 sm:gap-3 ${className}`}>
      {/* ===================================================================== */}
      {/* 1. ORIGINAL PIN + SEARCH MAGNIFIER + 12-DOT CLOCK DIAL EMBLEM         */}
      {/* ===================================================================== */}
      <div
        className={`relative ${iconSizes[size]} shrink-0 transition-transform duration-500 ease-out group-hover:scale-105 select-none`}
      >
        {/* Peaceful Ambient Living Halo behind pin */}
        <div
          className="absolute -inset-1.5 rounded-full blur-md opacity-35 -z-10"
          style={{ backgroundColor: "#10b981" }}
        />

        <svg
          viewBox="0 0 100 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id={`pin-grad-${uid}`}
              x1="16"
              y1="12"
              x2="84"
              y2="100"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#059669" />
              <stop offset="100%" stopColor="#0d9488" />
            </linearGradient>

            <filter
              id={`lens-shadow-${uid}`}
              x="20"
              y="16"
              width="60"
              height="60"
              filterUnits="userSpaceOnUse"
            >
              <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#0f172a" floodOpacity="0.18" />
            </filter>
          </defs>

          {/* 1. Soft Oval Ground Shadow */}
          <ellipse
            cx="50"
            cy="110"
            rx="18"
            ry="4"
            fill="#059669"
            className="opacity-25"
          />

          {/* 2. Fixed emerald/teal Location Pin Body */}
          <path
            d="M 50 100 C 42 86, 15 64, 15 42 A 35 35 0 1 1 85 42 C 85 64, 58 86, 50 100 Z"
            fill={`url(#pin-grad-${uid})`}
          />

          {/* Subtle Top Inner Gloss Curve on Pin */}
          <path
            d="M 23 35 A 30 30 0 0 1 50 16"
            stroke="#ffffff"
            strokeWidth="2.5"
            strokeLinecap="round"
            className="opacity-40"
          />

          {/* 3. Magnifying Search Lens Frame & Handle */}
          <path
            d="M 64 58 L 76 70 A 4 4 0 0 1 70 76 L 58 64 Z"
            fill="#FFFFFF"
            stroke="#E2E8F0"
            strokeWidth="1.2"
            className="drop-shadow-sm"
          />
          <circle
            cx="73"
            cy="73"
            r="3.2"
            fill="#10b981"
          />

          {/* Circular Lens Glass */}
          <circle
            cx="48"
            cy="42"
            r="22.5"
            fill="#FFFFFF"
            stroke="#F1F5F9"
            strokeWidth="2.5"
            filter={`url(#lens-shadow-${uid})`}
          />

          {/* 4. Clock Dial Face (12 Dots + Dashed Track + Hands) */}
          <circle
            cx="48"
            cy="42"
            r="18"
            fill="none"
            stroke="#E2E8F0"
            strokeWidth="1"
            strokeDasharray="1.5 2"
          />

          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const x = 48 + 15.5 * Math.sin(rad);
            const y = 42 - 15.5 * Math.cos(rad);
            const isCardinal = deg % 90 === 0;
            return (
              <circle
                key={deg}
                cx={x}
                cy={y}
                r={isCardinal ? 1.2 : 0.8}
                fill={isCardinal ? "#047857" : "#94A3B8"}
              />
            );
          })}

          {/* Clock Pivot Center */}
          <circle cx="48" cy="42" r="2.8" fill="#0F172A" />

          {/* Hour Hand */}
          <line
            x1="48"
            y1="42"
            x2="48"
            y2="30"
            stroke="#047857"
            strokeWidth="2.8"
            strokeLinecap="round"
          />

          {/* Fixed minute hand (no spin; only “dekho” changes colour) */}
          <line
            x1="48"
            y1="42"
            x2="48"
            y2="26"
            stroke="#10b981"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="48" cy="25.5" r="1.5" fill="#10b981" />
        </svg>
      </div>

      {/* ===================================================================== */}
      {/* 2. BRAND WORDMARK: "khujedekho" (ONLY “dekho” SLOWLY CYCLES COLOUR)   */}
      {/* ===================================================================== */}
      {!iconOnly && (
        <div className="flex flex-col text-left">
          <div className={`flex items-baseline font-black tracking-tight ${textSizes[size]} leading-none`}>
            <span
              className={
                isDark
                  ? "text-white font-black tracking-tight font-sans drop-shadow-sm"
                  : "text-zinc-900 dark:text-white font-black tracking-tight font-sans"
              }
            >
              khuje
            </span>

            <span
              className={`${isDark ? "logo-dekho-cycle-dark" : "logo-dekho-cycle"} ml-0.5 font-black tracking-tight font-sans`}
            >
              dekho
            </span>
          </div>

          {/* ================================================================= */}
          {/* 3. SLOGAN: "সঠিক সময়ে সঠিক ঠিকানায়"                              */}
          {/* ================================================================= */}
          {showTagline && (
            <div
              className={`flex items-center gap-1 pt-0.5 ${taglineSizes[size]} font-bold tracking-normal leading-none ${
                isDark ? "text-emerald-300/90" : "text-zinc-600 dark:text-zinc-300"
              }`}
            >
              <span className="relative flex h-1 w-1 shrink-0">
                <span
                  style={{ backgroundColor: "#10b981" }}
                  className="relative inline-flex rounded-full h-1 w-1"
                />
              </span>
              <span className="tracking-wide whitespace-nowrap">
                সঠিক সময়ে সঠিক ঠিকানায়
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );

  if (asLink) {
    return (
      <Link
        href="/"
        aria-label="KhujeDekho - সঠিক সময়ে সঠিক ঠিকানায়"
        className="inline-flex items-center"
      >
        {content}
      </Link>
    );
  }

  return content;
}
