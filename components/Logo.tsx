// components/Logo.tsx - Ultra-Crisp International Standard Brand Identity for KhujeDekho
"use client";

import React from "react";
import Link from "next/link";
import { Sparkles } from "lucide-react";

interface LogoProps {
  size?: "sm" | "md" | "lg" | "xl" | "hero";
  showTagline?: boolean;
  iconOnly?: boolean;
  className?: string;
  asLink?: boolean;
  variant?: "default" | "dark" | "light" | "white" | "hero";
}

export function Logo({
  size = "md",
  showTagline = true,
  iconOnly = false,
  className = "",
  asLink = true,
  variant = "default",
}: LogoProps) {
  const iconSizes = {
    sm: "h-8 w-8 rounded-xl",
    md: "h-10 w-10 rounded-2xl",
    lg: "h-12 w-12 rounded-2xl",
    xl: "h-16 w-16 rounded-3xl",
    hero: "h-16 w-16 sm:h-20 sm:w-20 rounded-3xl",
  };

  const textSizes = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-2xl",
    xl: "text-3xl",
    hero: "text-3xl sm:text-4xl lg:text-5xl",
  };

  const taglineSizes = {
    sm: "text-[9px]",
    md: "text-[10px]",
    lg: "text-xs",
    xl: "text-xs sm:text-sm",
    hero: "text-xs sm:text-sm md:text-base",
  };

  const isDark = variant === "dark" || variant === "white" || variant === "hero";

  const content = (
    <div className={`group flex items-center gap-2.5 sm:gap-3.5 ${className}`}>
      {/* ========================================================================= */}
      {/* 1. UNIQUE INTERNATIONAL STANDARD DISCOVERY BEACON ICON EMBLEM            */}
      {/* ========================================================================= */}
      <div
        className={`relative flex ${iconSizes[size]} shrink-0 items-center justify-center p-[2px] bg-gradient-to-tr from-emerald-500 via-teal-400 to-cyan-400 shadow-lg shadow-emerald-600/30 group-hover:scale-105 group-hover:shadow-emerald-500/50 transition-all duration-300`}
      >
        {/* Ambient Ring Glow */}
        <div className="absolute -inset-0.5 rounded-[inherit] bg-gradient-to-tr from-emerald-500 via-cyan-400 to-amber-300 opacity-40 group-hover:opacity-90 blur-xs transition-opacity animate-pulse" />

        {/* Inner Glassmorphic Deep Oceanic Chamber */}
        <div className="relative z-10 flex h-full w-full items-center justify-center rounded-[inherit] bg-gradient-to-br from-[#022119] via-[#042d22] to-[#02130e] overflow-hidden border border-emerald-400/20">
          {/* Rotating Conic Radar Sweep */}
          <div className="absolute inset-0 bg-[conic-gradient(from_0deg,transparent_0_280deg,rgba(52,211,153,0.45)_360deg)] animate-[spin_4s_linear_infinite] pointer-events-none" />

          {/* Precision SVG Vector Mark (Compass Navigation Star + Real-time Radar Pulse) */}
          <svg
            viewBox="0 0 48 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-full w-full relative z-10 p-1"
          >
            <defs>
              {/* Outer Optics Ring Gradient */}
              <linearGradient id="lens-ring-grad" x1="6" y1="6" x2="42" y2="42" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#34D399" />
                <stop offset="50%" stopColor="#22D3EE" />
                <stop offset="100%" stopColor="#38BDF8" />
              </linearGradient>

              {/* Upper North Prism Facet Gradient */}
              <linearGradient id="prism-up-grad" x1="24" y1="8" x2="34" y2="28" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="40%" stopColor="#6EE7B7" />
                <stop offset="100%" stopColor="#10B981" />
              </linearGradient>

              {/* Lower South Prism Facet Gradient */}
              <linearGradient id="prism-down-grad" x1="14" y1="20" x2="24" y2="40" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#059669" />
                <stop offset="60%" stopColor="#0891B2" />
                <stop offset="100%" stopColor="#0284C7" />
              </linearGradient>

              {/* Center Radar Beacon Core Glow */}
              <radialGradient id="core-glow" cx="24" cy="24" r="12" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.9" />
                <stop offset="60%" stopColor="#10B981" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#059669" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* 1. Concentric Background Radar Wave */}
            <circle cx="24" cy="24" r="15" fill="url(#core-glow)" />

            {/* 2. Outer Precision Ring with Dashed Measurement Track */}
            <circle
              cx="24"
              cy="24"
              r="17"
              stroke="url(#lens-ring-grad)"
              strokeWidth="1.2"
              strokeDasharray="2 2"
              className="opacity-75 animate-[spin_25s_linear_infinite]"
            />

            {/* 3. Cardinal Precision Navigation Markers (N, S, E, W) */}
            <circle cx="24" cy="5" r="1.5" fill="#34D399" />
            <circle cx="43" cy="24" r="1.5" fill="#22D3EE" />
            <circle cx="24" cy="43" r="1.5" fill="#38BDF8" />
            <circle cx="5" cy="24" r="1.5" fill="#34D399" />

            {/* 4. Modern Geometric Compass Diamond (North-South Discovery Beacon) */}
            <path
              d="M24 8L31 23L24 25L17 23Z"
              fill="url(#prism-up-grad)"
              className="drop-shadow-sm"
            />
            <path
              d="M24 40L17 25L24 23L31 25Z"
              fill="url(#prism-down-grad)"
              className="drop-shadow-sm"
            />

            {/* East-West Horizontal Wings */}
            <path
              d="M8 24L23 18L24 24L23 30Z"
              fill="#0D9488"
              className="opacity-90"
            />
            <path
              d="M40 24L25 18L24 24L25 30Z"
              fill="#0284C7"
              className="opacity-90"
            />

            {/* 5. Center Real-time Live Beacon Pulse Core */}
            <circle cx="24" cy="24" r="5" fill="#042F2E" stroke="#34D399" strokeWidth="1.2" />
            <circle cx="24" cy="24" r="2.8" fill="#F59E0B" />
            <circle
              cx="24"
              cy="24"
              r="7"
              stroke="#FBBF24"
              strokeWidth="0.8"
              strokeDasharray="2 1.5"
              className="animate-[spin_6s_linear_infinite]"
            />

            {/* 6. Dynamic Discovery Sparkle */}
            <circle
              cx="35"
              cy="11"
              r="2"
              fill="#FEF08A"
              className="animate-ping"
              style={{ animationDuration: "2.5s" }}
            />
          </svg>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. CRYSTAL-CLEAR BRAND WORDMARK: "KhujeDekho" (ALWAYS HIGH CONTRAST)     */}
      {/* ========================================================================= */}
      {!iconOnly && (
        <div className="flex flex-col text-left">
          {/* Main International Wordmark */}
          <div className={`flex items-center gap-1 sm:gap-1.5 font-black tracking-tight ${textSizes[size]} leading-none`}>
            {/* "Khuje" - Crystal Clear & High Contrast on ALL Backgrounds */}
            <span
              className={
                isDark
                  ? "text-white font-black drop-shadow-sm tracking-tight font-sans"
                  : "text-zinc-900 dark:text-white font-black tracking-tight font-sans"
              }
            >
              Khuje
            </span>

            {/* "Dekho" with Radiant Emerald-Cyan Gradient */}
            <span
              className={
                isDark
                  ? "bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-300 bg-clip-text text-transparent font-black drop-shadow-sm font-sans"
                  : "bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 dark:from-emerald-400 dark:via-teal-300 dark:to-cyan-400 bg-clip-text text-transparent font-black font-sans"
              }
            >
              Dekho
            </span>

            {/* Micro Live Sparkle Accent */}
            <Sparkles
              className={`h-3 w-3 sm:h-3.5 sm:w-3.5 ${
                isDark ? "text-amber-300" : "text-amber-500"
              } animate-pulse shrink-0 ml-0.5`}
            />

            {/* Modern Dual-Language Bengali Micro Badge */}
            <span
              className={`text-[10px] sm:text-[11px] font-bold px-1.5 py-0.5 rounded-md leading-none border transition-colors ${
                isDark
                  ? "bg-emerald-950/70 text-emerald-300 border-emerald-700/50"
                  : "bg-emerald-50 text-emerald-800 border-emerald-200/80 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border-emerald-800"
              }`}
            >
              খুঁজে দেখো
            </span>

            {/* Country Edition Badge for Larger Sizes */}
            {(size === "lg" || size === "xl" || size === "hero") && (
              <span className="hidden sm:inline-flex items-center rounded-md bg-cyan-500/15 border border-cyan-400/30 px-1.5 py-0.5 text-[9px] font-black uppercase text-cyan-400 tracking-wider">
                .BD
              </span>
            )}
          </div>

          {/* ========================================================================= */}
          {/* 3. UNIFIED TAGLINE: "Right Time, Right Place • সঠিক সময়ে সঠিক ঠিকানায়"   */}
          {/* ========================================================================= */}
          {showTagline && (
            <div
              className={`hidden sm:flex items-center gap-1.5 pt-1 ${taglineSizes[size]} font-semibold leading-none ${
                isDark
                  ? "text-emerald-200/90"
                  : "text-emerald-700 dark:text-emerald-400"
              }`}
            >
              {/* Radar Live Beacon Dot */}
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="tracking-tight whitespace-nowrap">
                Right Time, Right Place • সঠিক সময়ে সঠিক ঠিকানায়
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );

  if (asLink) {
    return (
      <Link href="/" aria-label="KhujeDekho - Right Time, Right Place" className="inline-flex items-center">
        {content}
      </Link>
    );
  }

  return content;
}
