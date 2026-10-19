// components/Logo.tsx - Ultra-Modern Vector Brand Logo for KhujeDekho (খুঁজে দেখো)
"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "./LanguageContext";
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
  const { lang } = useLanguage();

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
      {/* Dynamic Animated Vector Logo Icon Badge */}
      <div
        className={`relative flex ${iconSizes[size]} shrink-0 items-center justify-center p-[2px] bg-gradient-to-tr from-emerald-500 via-teal-400 to-amber-300 shadow-lg shadow-emerald-600/25 group-hover:scale-105 group-hover:shadow-emerald-500/40 transition-all duration-300`}
      >
        {/* Ambient Ring Glow */}
        <div className="absolute -inset-0.5 rounded-[inherit] bg-gradient-to-tr from-emerald-500 via-cyan-400 to-amber-300 opacity-40 group-hover:opacity-80 blur-xs transition-opacity animate-pulse" />

        {/* Inner Glassmorphic Frame */}
        <div className="relative z-10 flex h-full w-full items-center justify-center rounded-[inherit] bg-gradient-to-br from-emerald-900 via-teal-950 to-zinc-950 overflow-hidden">
          {/* Subtle Radar Sweep Rotation Beam */}
          <div className="absolute inset-0 bg-[conic-gradient(from_0deg,transparent_0_300deg,rgba(52,211,153,0.35)_360deg)] animate-[spin_4s_linear_infinite] pointer-events-none" />

          {/* Precision SVG Mark */}
          <svg
            viewBox="0 0 48 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-full w-full relative z-10 p-1"
          >
            <defs>
              <linearGradient id="pin-gradient-v2" x1="12" y1="8" x2="36" y2="40" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="60%" stopColor="#A7F3D0" />
                <stop offset="100%" stopColor="#38BDF8" />
              </linearGradient>
              <radialGradient id="beacon-glow" cx="24" cy="21" r="8" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Aerodynamic Geometric Location Pin */}
            <path
              d="M24 7C16.27 7 10 13.27 10 21C10 30.1 21.3 39.5 23.2 41C23.7 41.4 24.3 41.4 24.8 41C26.7 39.5 38 30.1 38 21C38 13.27 31.73 7 24 7Z"
              fill="url(#pin-gradient-v2)"
              className="drop-shadow-sm"
            />

            {/* Ambient Beacon Radar Wave */}
            <circle cx="24" cy="21" r="10" fill="url(#beacon-glow)" />

            {/* Precision Time Dial / Compass Ring */}
            <circle cx="24" cy="21" r="7.5" fill="#042F2E" stroke="#10B981" strokeWidth="1.8" />

            {/* Radar Coordinates / Compass Cardinal Ticks */}
            <line x1="24" y1="14" x2="24" y2="15.8" stroke="#34D399" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="24" y1="26.2" x2="24" y2="28" stroke="#34D399" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="17" y1="21" x2="18.8" y2="21" stroke="#34D399" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="29.2" y1="21" x2="31" y2="21" stroke="#34D399" strokeWidth="1.5" strokeLinecap="round" />

            {/* Precision Time Hands (Representing 'সঠিক সময়' at 10:10) */}
            <line x1="24" y1="21" x2="20" y2="16.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
            <line x1="24" y1="21" x2="28" y2="18" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />

            {/* Center Live Beacon Amber Dot with Pulse */}
            <circle cx="24" cy="21" r="2.8" fill="#F59E0B" />
            <circle cx="24" cy="21" r="4.2" stroke="#FBBF24" strokeWidth="0.8" strokeDasharray="2 1" />

            {/* Sparkle of Discovery */}
            <circle cx="34.5" cy="11.5" r="2" fill="#FEF08A" className="animate-ping" style={{ animationDuration: "3s" }} />
          </svg>
        </div>
      </div>

      {/* Typography Section */}
      {!iconOnly && (
        <div className="flex flex-col text-left">
          {/* Main Brand Title: খুঁজে দেখো / KhujeDekho */}
          <div className={`flex items-center gap-1.5 font-black tracking-tight ${textSizes[size]} leading-none`}>
            {/* Word 1: খুঁজে / Khuje */}
            <span
              className={
                isHero || isWhite
                  ? "text-white font-black drop-shadow-md tracking-tight"
                  : "text-zinc-900 dark:text-zinc-50 font-black tracking-tight"
              }
            >
              {lang === "bn" ? "খুঁজে" : "Khuje"}
            </span>

            {/* Word 2: দেখো / Dekho with Radiant Modern Gradient */}
            <span
              className={
                isHero
                  ? "bg-gradient-to-r from-emerald-300 via-teal-200 to-cyan-300 bg-clip-text text-transparent font-black drop-shadow-sm"
                  : isWhite
                  ? "bg-gradient-to-r from-emerald-200 via-teal-100 to-cyan-200 bg-clip-text text-transparent font-black"
                  : "bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-600 dark:from-emerald-400 dark:via-teal-300 dark:to-cyan-400 bg-clip-text text-transparent font-black"
              }
            >
              {lang === "bn" ? "দেখো" : "Dekho"}
            </span>

            {/* Micro Live Sparkle Accent */}
            <Sparkles
              className={`h-3.5 w-3.5 sm:h-4 sm:w-4 ${
                isHero ? "text-amber-300" : "text-amber-500"
              } animate-pulse shrink-0`}
            />

            {/* Optional BD Super-App Pill for larger sizes */}
            {(size === "lg" || size === "xl" || size === "hero") && (
              <span className="hidden sm:inline-flex items-center rounded-md bg-emerald-500/20 border border-emerald-400/30 px-1.5 py-0.5 text-[9px] font-black uppercase text-emerald-300 tracking-wider ml-1">
                LIVE
              </span>
            )}
          </div>

          {/* Fixed Tagline: সঠিক সময়ে সঠিক ঠিকানায় */}
          {showTagline && (
            <div
              className={`flex items-center gap-1.5 pt-1 ${taglineSizes[size]} font-bold leading-none ${
                isHero || isWhite
                  ? "text-emerald-200/95"
                  : "text-emerald-700 dark:text-emerald-400"
              }`}
            >
              {/* Radar Live Beacon Dot */}
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="tracking-tight">
                {lang === "bn" ? "সঠিক সময়ে সঠিক ঠিকানায়" : "Right Time, Right Place"}
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );

  if (asLink) {
    return (
      <Link href="/" aria-label="KhujeDekho Home" className="inline-flex items-center">
        {content}
      </Link>
    );
  }

  return content;
}
