// components/Logo.tsx - Official Dynamic & Animated KhujeDekho Identity
// Visual Motif: Precision Location Pin + Search Magnifier + Live Clock Dial ("সঠিক সময়ে সঠিক ঠিকানায়")
// Feature: Multi-color theme shifting signifying "সব নাগরিক সেবা এক প্ল্যাটফর্মে"
"use client";

import React, { useEffect, useState } from "react";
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

// 5 Dynamic Civic Themes (Changes color on interval to represent that KhujeDekho has EVERYTHING)
const CIVIC_THEMES = [
  {
    name: "নাগরিক সেবা",
    pinGradFrom: "#059669",
    pinGradTo: "#0d9488",
    accent: "#10b981",
    textGradient: "from-emerald-600 via-teal-600 to-emerald-700",
    darkTextGradient: "from-emerald-400 via-teal-300 to-emerald-300",
  },
  {
    name: "যাতায়াত ও ট্রানজিট",
    pinGradFrom: "#0284c7",
    pinGradTo: "#2563eb",
    accent: "#38bdf8",
    textGradient: "from-sky-600 via-blue-600 to-indigo-600",
    darkTextGradient: "from-sky-400 via-blue-300 to-cyan-300",
  },
  {
    name: "জরুরি ও স্বাস্থ্য",
    pinGradFrom: "#e11d48",
    pinGradTo: "#f43f5e",
    accent: "#fb7185",
    textGradient: "from-rose-600 via-pink-600 to-rose-700",
    darkTextGradient: "from-rose-400 via-pink-300 to-rose-300",
  },
  {
    name: "কাঁচাবাজার ও দরদাম",
    pinGradFrom: "#d97706",
    pinGradTo: "#f59e0b",
    accent: "#fbbf24",
    textGradient: "from-amber-600 via-orange-600 to-amber-700",
    darkTextGradient: "from-amber-400 via-orange-300 to-yellow-300",
  },
  {
    name: "সরকারি চাকরি ও সেবা",
    pinGradFrom: "#7c3aed",
    pinGradTo: "#6366f1",
    accent: "#a78bfa",
    textGradient: "from-purple-600 via-indigo-600 to-violet-700",
    darkTextGradient: "from-purple-400 via-indigo-300 to-violet-300",
  },
];

export function Logo({
  size = "md",
  showTagline = true,
  iconOnly = false,
  className = "",
  asLink = true,
  variant = "default",
}: LogoProps) {
  // Dynamic color rotation every 4.5 seconds to showcase "সব সেবা এক প্ল্যাটফর্মে"
  const [themeIndex, setThemeIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setThemeIndex((prev) => (prev + 1) % CIVIC_THEMES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const activeTheme = CIVIC_THEMES[themeIndex];

  const iconSizes = {
    sm: "h-8 w-7",
    md: "h-10 w-8.5",
    lg: "h-12 w-10",
    xl: "h-16 w-14",
    hero: "h-16 w-14 sm:h-20 sm:w-17",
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
    <div className={`group flex items-center gap-2.5 sm:gap-3 ${className}`}>
      {/* ========================================================================= */}
      {/* 1. DYNAMIC & ANIMATED LOGO EMBLEM: PIN + SEARCH MAGNIFIER + CLOCK DIAL   */}
      {/* ========================================================================= */}
      <div className={`relative ${iconSizes[size]} shrink-0 transition-transform duration-300 group-hover:scale-105 select-none`}>
        <svg
          viewBox="0 0 100 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full overflow-visible"
        >
          <defs>
            {/* Dynamic Animated Gradient for the Location Pin */}
            <linearGradient id={`pin-grad-${themeIndex}`} x1="16" y1="12" x2="84" y2="100" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor={activeTheme.pinGradFrom} />
              <stop offset="100%" stopColor={activeTheme.pinGradTo} />
            </linearGradient>

            {/* Lens Glass Shadow */}
            <filter id="lens-shadow" x="20" y="16" width="60" height="60" filterUnits="userSpaceOnUse">
              <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#0f172a" floodOpacity="0.18" />
            </filter>
          </defs>

          {/* 1. Soft Oval Ground Shadow */}
          <ellipse
            cx="50"
            cy="110"
            rx="18"
            ry="4"
            fill={activeTheme.pinGradFrom}
            className="transition-colors duration-1000 opacity-25"
          />

          {/* 2. Location Pin Body (সঠিক ঠিকানায়) with Smooth Dynamic Color Transition */}
          <path
            d="M 50 100 C 42 86, 15 64, 15 42 A 35 35 0 1 1 85 42 C 85 64, 58 86, 50 100 Z"
            fill={`url(#pin-grad-${themeIndex})`}
            className="transition-all duration-1000"
          />

          {/* Subtle Top Inner Gloss Curve on Pin */}
          <path
            d="M 23 35 A 30 30 0 0 1 50 16"
            stroke="#ffffff"
            strokeWidth="2.5"
            strokeLinecap="round"
            className="opacity-40"
          />

          {/* 3. Magnifying Search Lens (খুঁজে দেখো) Frame & Handle */}
          {/* Handle */}
          <path
            d="M 64 58 L 76 70 A 4 4 0 0 1 70 76 L 58 64 Z"
            fill="#FFFFFF"
            stroke="#E2E8F0"
            strokeWidth="1.2"
            className="drop-shadow-sm"
          />
          {/* Handle Accent Tip */}
          <circle cx="73" cy="73" r="3.2" fill="#F59E0B" />

          {/* Circular Lens Glass */}
          <circle
            cx="48"
            cy="42"
            r="22.5"
            fill="#FFFFFF"
            stroke="#F1F5F9"
            strokeWidth="2.5"
            filter="url(#lens-shadow)"
          />

          {/* 4. Clock Dial Face (সঠিক সময়ে) */}
          {/* Subtle Outer Clock Track */}
          <circle
            cx="48"
            cy="42"
            r="18"
            fill="none"
            stroke="#E2E8F0"
            strokeWidth="1"
            strokeDasharray="1.5 2"
          />

          {/* 12 Hour Subtle Dots */}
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

          {/* Hour Hand (Pointing at ~10 o'clock like the user's reference image) */}
          <line
            x1="48"
            y1="42"
            x2="48"
            y2="30"
            stroke="#047857"
            strokeWidth="2.8"
            strokeLinecap="round"
          />

          {/* Animated Minute Hand (Smooth, Real-time Rotation) */}
          <g
            style={{
              transformOrigin: "48px 42px",
            }}
            className="animate-[spin_10s_linear_infinite]"
          >
            <line
              x1="48"
              y1="42"
              x2="48"
              y2="26"
              stroke="#F59E0B"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <circle cx="48" cy="25.5" r="1.5" fill="#F59E0B" />
          </g>
        </svg>
      </div>

      {/* ========================================================================= */}
      {/* 2. BRAND WORDMARK: "khujedekho" (MATCHING USER REFERENCE DESIGN)        */}
      {/* ========================================================================= */}
      {!iconOnly && (
        <div className="flex flex-col text-left">
          {/* Main Wordmark */}
          <div className={`flex items-baseline font-black tracking-tight ${textSizes[size]} leading-none`}>
            {/* "khuje" - Dark Slate in light mode, pure white in dark mode */}
            <span
              className={
                isDark
                  ? "text-white font-black tracking-tight font-sans drop-shadow-sm"
                  : "text-zinc-900 dark:text-white font-black tracking-tight font-sans"
              }
            >
              khuje
            </span>

            {/* "dekho" - Dynamic Gradient that shifts with active civic category */}
            <span
              className={`bg-gradient-to-r ${
                isDark ? activeTheme.darkTextGradient : activeTheme.textGradient
              } bg-clip-text text-transparent font-black tracking-tight font-sans transition-all duration-1000`}
            >
              dekho
            </span>

            {/* Micro Live Sparkle */}
            <Sparkles
              className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-amber-400 animate-pulse shrink-0 ml-1"
            />
          </div>

          {/* ========================================================================= */}
          {/* 3. SLOGAN: "সঠিক সময়ে সঠিক ঠিকানায়" (AS SPECIFIED BY USER)               */}
          {/* ========================================================================= */}
          {showTagline && (
            <div
              className={`flex items-center gap-1.5 pt-1 ${taglineSizes[size]} font-bold tracking-normal leading-none ${
                isDark
                  ? "text-emerald-300/90"
                  : "text-zinc-600 dark:text-zinc-300"
              }`}
            >
              {/* Dynamic Theme Radar Beacon Pulse Dot */}
              <span className="relative flex h-1.5 w-1.5 shrink-0">
                <span
                  style={{ backgroundColor: activeTheme.accent }}
                  className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 transition-colors duration-1000"
                />
                <span
                  style={{ backgroundColor: activeTheme.accent }}
                  className="relative inline-flex rounded-full h-1.5 w-1.5 transition-colors duration-1000"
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
      <Link href="/" aria-label="khujedekho - সঠিক সময়ে সঠিক ঠিকানায়" className="inline-flex items-center">
        {content}
      </Link>
    );
  }

  return content;
}
