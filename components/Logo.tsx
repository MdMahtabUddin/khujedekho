// components/Logo.tsx - Official Vector Brand Logo for KhujeDekho (খুঁজে দেখো)
"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "./LanguageContext";

interface LogoProps {
  size?: "sm" | "md" | "lg" | "xl";
  showTagline?: boolean;
  iconOnly?: boolean;
  className?: string;
  asLink?: boolean;
}

export function Logo({
  size = "md",
  showTagline = true,
  iconOnly = false,
  className = "",
  asLink = true,
}: LogoProps) {
  const { lang } = useLanguage();

  const iconSizes = {
    sm: "h-8 w-8",
    md: "h-10 w-10",
    lg: "h-12 w-12",
    xl: "h-16 w-16",
  };

  const textSizes = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-2xl",
    xl: "text-3xl",
  };

  const taglineSizes = {
    sm: "text-[9px]",
    md: "text-[10px]",
    lg: "text-xs",
    xl: "text-sm",
  };

  const content = (
    <div className={`group flex items-center gap-2.5 ${className}`}>
      {/* Dynamic Animated Vector Logo Icon Badge */}
      <div
        className={`relative flex ${iconSizes[size]} shrink-0 items-center justify-center rounded-2xl bg-gradient-to-tr from-emerald-600 via-teal-600 to-sky-600 p-0.5 shadow-md shadow-emerald-600/20 group-hover:scale-105 group-hover:shadow-emerald-500/30 transition-all duration-300`}
      >
        {/* Ambient Ring Glow */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-emerald-500 to-sky-400 opacity-0 group-hover:opacity-40 blur-xs transition-opacity" />

        {/* SVG Mark */}
        <svg
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full relative z-10"
        >
          <defs>
            <linearGradient id="inner-pin-grad" x1="14" y1="10" x2="34" y2="38" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#FFFFFF" />
              <stop offset="100%" stop-color="#E0F2FE" />
            </linearGradient>
          </defs>

          {/* Location Pin Shape */}
          <path
            d="M24 8.5C16.82 8.5 11 14.32 11 21.5C11 29.8 21.2 38.3 23.1 39.8C23.65 40.2 24.35 40.2 24.9 39.8C26.8 38.3 37 29.8 37 21.5C37 14.32 31.18 8.5 24 8.5Z"
            fill="url(#inner-pin-grad)"
          />

          {/* Time Dial / Radar Ring (Representing Real-time "সঠিক সময়ে") */}
          <circle cx="24" cy="21" r="7.5" fill="#FFFFFF" stroke="#059669" strokeWidth="1.75" />

          {/* Clock / Compass Hands (10:10 Position) */}
          <line x1="24" y1="21" x2="20.5" y2="17.2" stroke="#0F766E" strokeWidth="2" strokeLinecap="round" />
          <line x1="24" y1="21" x2="27.5" y2="18.5" stroke="#0F766E" strokeWidth="1.8" strokeLinecap="round" />

          {/* Live Beacon Radar Pulse Dot (Golden-amber) */}
          <circle cx="24" cy="21" r="2.2" fill="#F59E0B" />
          <circle cx="24" cy="21" r="3.6" stroke="#F59E0B" strokeOpacity="0.7" strokeWidth="0.8" fill="none" />

          {/* Tiny Discovery Starlet */}
          <circle cx="34.5" cy="11.5" r="1.8" fill="#FEF08A" />
        </svg>
      </div>

      {/* Typography Section */}
      {!iconOnly && (
        <div className="flex flex-col">
          <div className={`flex items-center gap-1 font-black tracking-tight ${textSizes[size]} leading-none`}>
            <span className="text-emerald-950 dark:text-emerald-300 font-sans">
              {lang === "bn" ? "খুঁজে" : "Khuje"}
            </span>
            <span className="bg-gradient-to-r from-teal-600 to-sky-600 bg-clip-text text-transparent dark:from-teal-400 dark:to-sky-400 font-sans">
              {lang === "bn" ? "দেখো" : "Dekho"}
            </span>
          </div>

          {showTagline && (
            <div className={`flex items-center gap-1.5 pt-0.5 ${taglineSizes[size]} font-bold text-emerald-700 dark:text-emerald-400 leading-none`}>
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
              <span>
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
      <Link href="/" aria-label="KhujeDekho Home">
        {content}
      </Link>
    );
  }

  return content;
}
