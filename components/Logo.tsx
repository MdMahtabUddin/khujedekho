// components/Logo.tsx - International Standard Monogram & Vector Brand Identity for KhujeDekho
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
  variant?: "default" | "hero" | "white";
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

  const isHero = variant === "hero";
  const isWhite = variant === "white";

  const content = (
    <div className={`group flex items-center gap-2.5 sm:gap-3 ${className}`}>
      {/* ========================================================================= */}
      {/* 1. DYNAMIC MONOGRAM EMBLEM (STYLED ENGLISH LETTER 'K' + RADAR & BEACON) */}
      {/* ========================================================================= */}
      <div
        className={`relative flex ${iconSizes[size]} shrink-0 items-center justify-center p-[2px] bg-gradient-to-tr from-emerald-500 via-teal-400 to-amber-300 shadow-lg shadow-emerald-600/25 group-hover:scale-105 group-hover:shadow-emerald-500/40 transition-all duration-300`}
      >
        {/* Ambient Ring Glow */}
        <div className="absolute -inset-0.5 rounded-[inherit] bg-gradient-to-tr from-emerald-500 via-cyan-400 to-amber-300 opacity-40 group-hover:opacity-85 blur-xs transition-opacity animate-pulse" />

        {/* Inner Glassmorphic Frame */}
        <div className="relative z-10 flex h-full w-full items-center justify-center rounded-[inherit] bg-gradient-to-br from-emerald-950 via-teal-950 to-zinc-950 overflow-hidden">
          {/* Subtle Radar Sweep Rotation Beam */}
          <div className="absolute inset-0 bg-[conic-gradient(from_0deg,transparent_0_300deg,rgba(52,211,153,0.35)_360deg)] animate-[spin_4s_linear_infinite] pointer-events-none" />

          {/* Precision SVG Monogram Mark based on English letter 'K' */}
          <svg
            viewBox="0 0 48 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-full w-full relative z-10 p-1"
          >
            <defs>
              {/* Vertical Pillar Gradient */}
              <linearGradient id="k-stem-grad" x1="10" y1="8" x2="16" y2="40" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="60%" stopColor="#A7F3D0" />
                <stop offset="100%" stopColor="#34D399" />
              </linearGradient>

              {/* Upper Compass Arrow Arm Gradient */}
              <linearGradient id="k-arm-grad" x1="16" y1="22" x2="36" y2="9" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#34D399" />
                <stop offset="100%" stopColor="#38BDF8" />
              </linearGradient>

              {/* Lower Transit Route Leg Gradient */}
              <linearGradient id="k-leg-grad" x1="16" y1="24" x2="36" y2="39" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#10B981" />
                <stop offset="100%" stopColor="#06B6D4" />
              </linearGradient>

              {/* Center Radar Beacon Glow */}
              <radialGradient id="k-glow-core" cx="20" cy="24" r="10" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Ambient Beacon Radar Wave */}
            <circle cx="20" cy="24" r="12" fill="url(#k-glow-core)" />

            {/* 1. Letter 'K' Vertical Stem (Precision Pillar) */}
            <rect x="10" y="9" width="6" height="30" rx="3" fill="url(#k-stem-grad)" />

            {/* Map Pin Locator Dot on top of stem */}
            <circle cx="13" cy="12" r="1.5" fill="#FFFFFF" />

            {/* 2. Letter 'K' Upper Arrow Arm (Upward Compass Arrow toward Discovery) */}
            <path
              d="M16 23L30 10C31.5 8.7 34 9.7 34 11.7V16.5C34 17.5 33.5 18.4 32.7 19L22.5 27L16 23Z"
              fill="url(#k-arm-grad)"
              className="drop-shadow-sm"
            />

            {/* 3. Letter 'K' Lower Leg (Transit Route Anchor) */}
            <path
              d="M17 25L30.5 37.2C31.8 38.3 34 37.4 34 35.7V31C34 30 33.5 29.1 32.7 28.5L23.5 21L17 25Z"
              fill="url(#k-leg-grad)"
              className="drop-shadow-sm"
            />

            {/* 4. Center Junction Live Radar Beacon */}
            <circle cx="20" cy="24" r="4.2" fill="#042F2E" stroke="#34D399" strokeWidth="1.2" />
            <circle cx="20" cy="24" r="2.4" fill="#F59E0B" />
            <circle cx="20" cy="24" r="3.4" stroke="#FBBF24" strokeWidth="0.6" strokeDasharray="1.5 1" />

            {/* 5. Discovery Sparkle Star */}
            <circle
              cx="34"
              cy="10"
              r="1.8"
              fill="#FEF08A"
              className="animate-ping"
              style={{ animationDuration: "3s" }}
            />
          </svg>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. UNIFIED FIXED BRAND WORDMARK: "KhujeDekho" (ENGLISH LETTERING)         */}
      {/* ========================================================================= */}
      {!iconOnly && (
        <div className="flex flex-col text-left">
          {/* Main International Wordmark */}
          <div className={`flex items-center gap-0.5 sm:gap-1 font-black tracking-tight ${textSizes[size]} leading-none`}>
            {/* "Khuje" */}
            <span
              className={
                isHero || isWhite
                  ? "text-white font-black drop-shadow-sm tracking-tight font-sans"
                  : "text-zinc-950 dark:text-white font-black tracking-tight font-sans"
              }
            >
              Khuje
            </span>

            {/* "Dekho" with Radiant Modern Gradient */}
            <span
              className={
                isHero
                  ? "bg-gradient-to-r from-emerald-300 via-teal-200 to-cyan-300 bg-clip-text text-transparent font-black drop-shadow-sm font-sans"
                  : isWhite
                  ? "bg-gradient-to-r from-emerald-200 via-teal-100 to-cyan-200 bg-clip-text text-transparent font-black font-sans"
                  : "bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-600 dark:from-emerald-400 dark:via-teal-300 dark:to-cyan-400 bg-clip-text text-transparent font-black font-sans"
              }
            >
              Dekho
            </span>

            {/* Micro Live Sparkle Accent */}
            <Sparkles
              className={`h-3 w-3 sm:h-3.5 sm:w-3.5 ${
                isHero ? "text-amber-300" : "text-amber-500"
              } animate-pulse shrink-0 ml-0.5`}
            />

            {/* Country/Edition Micro-Badge */}
            {(size === "lg" || size === "xl" || size === "hero") && (
              <span className="hidden sm:inline-flex items-center rounded-md bg-emerald-500/20 border border-emerald-400/30 px-1.5 py-0.5 text-[9px] font-black uppercase text-emerald-300 tracking-wider ml-1">
                .BD
              </span>
            )}
          </div>

          {/* ========================================================================= */}
          {/* 3. FIXED UNIFIED TAGLINE: "Right Time, Right Place • সঠিক সময়ে সঠিক ঠিকানায়" */}
          {/* ========================================================================= */}
          {showTagline && (
            <div
              className={`flex items-center gap-1.5 pt-1 ${taglineSizes[size]} font-semibold leading-none ${
                isHero || isWhite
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
