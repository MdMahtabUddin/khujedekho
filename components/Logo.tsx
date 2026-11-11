// components/Logo.tsx - Official Dynamic & Animated KhujeDekho Identity
// Visual Motif: Precision Location Pin + Search Magnifier + Live Clock Dial ("সঠিক সময়ে সঠিক ঠিকানায়")
// Feature: Multi-color theme shifting signifying "সব নাগরিক সেবা এক প্ল্যাটফর্মে" with International-grade Liquid Sweep Flourish
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import { useCivicTheme, CIVIC_THEMES } from "./CivicThemeContext";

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
  const { themeIndex, theme: activeTheme } = useCivicTheme();
  const [currentThemeIndex, setCurrentThemeIndex] = useState(themeIndex);
  const [prevThemeIndex, setPrevThemeIndex] = useState(themeIndex);
  const [isShifting, setIsShifting] = useState(false);

  // Trigger rich, eye-catching color shift flourish animation whenever themeIndex rotates
  useEffect(() => {
    if (themeIndex !== currentThemeIndex) {
      setPrevThemeIndex(currentThemeIndex);
      setCurrentThemeIndex(themeIndex);
      setIsShifting(true);
      const timer = setTimeout(() => setIsShifting(false), 1150);
      return () => clearTimeout(timer);
    }
  }, [themeIndex, currentThemeIndex]);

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
      <div
        className={`relative ${iconSizes[size]} shrink-0 transition-transform duration-300 group-hover:scale-105 select-none ${
          isShifting ? "animate-pin-shift" : ""
        }`}
      >
        {/* Ambient Living Halo / Aura Glow behind pin */}
        <div
          className={`absolute -inset-1.5 rounded-full blur-md opacity-45 transition-colors duration-1000 -z-10 ${
            isShifting ? "animate-aura-burst" : "animate-logo-aura"
          }`}
          style={{ backgroundColor: activeTheme.accent }}
        />

        {/* Diagonal Light Flare Sweep across pin during color shift */}
        {isShifting && (
          <div className="absolute inset-0 overflow-hidden rounded-full pointer-events-none z-10">
            <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-white/50 to-transparent animate-light-flare" />
          </div>
        )}

        <svg
          viewBox="0 0 100 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full overflow-visible"
        >
          <defs>
            {/* Pre-define all 10 linear gradients so SVG rendering is rock solid without flickering */}
            {CIVIC_THEMES.map((t, idx) => (
              <linearGradient
                key={t.id}
                id={`pin-grad-${idx}`}
                x1="16"
                y1="12"
                x2="84"
                y2="100"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor={t.pinGradFrom} />
                <stop offset="100%" stopColor={t.pinGradTo} />
              </linearGradient>
            ))}

            {/* Lens Glass Shadow */}
            <filter id="lens-shadow" x="20" y="16" width="60" height="60" filterUnits="userSpaceOnUse">
              <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#0f172a" floodOpacity="0.18" />
            </filter>
          </defs>

          {/* 1. Soft Oval Ground Shadow with smooth color interpolation */}
          <ellipse
            cx="50"
            cy="110"
            rx="18"
            ry="4"
            fill={activeTheme.pinGradFrom}
            className="transition-colors duration-1000 opacity-25"
          />

          {/* 2. Dual Cross-fading Location Pin Body (সঠিক ঠিকানায়) with smooth morphing */}
          {CIVIC_THEMES.map((t, idx) => {
            const isCurrent = idx === currentThemeIndex;
            const isPrev = idx === prevThemeIndex;
            if (!isCurrent && !isPrev) return null;
            return (
              <path
                key={t.id}
                d="M 50 100 C 42 86, 15 64, 15 42 A 35 35 0 1 1 85 42 C 85 64, 58 86, 50 100 Z"
                fill={`url(#pin-grad-${idx})`}
                className="transition-opacity duration-1000 ease-in-out"
                style={{ opacity: isCurrent ? 1 : 0 }}
              />
            );
          })}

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
          <circle
            cx="73"
            cy="73"
            r="3.2"
            fill={activeTheme.accent}
            className="transition-colors duration-1000"
          />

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

          {/* Expanding Radar Ripple inside Lens during Color Shift */}
          {isShifting && (
            <circle
              cx="48"
              cy="42"
              r="22"
              stroke={activeTheme.accent}
              strokeWidth="2.2"
              fill="none"
              className="animate-ping opacity-60 pointer-events-none"
            />
          )}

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
            className={isShifting ? "animate-[spin_4s_cubic-bezier(0.2,0.8,0.2,1)_infinite]" : "animate-[spin_10s_linear_infinite]"}
          >
            <line
              x1="48"
              y1="42"
              x2="48"
              y2="26"
              stroke={activeTheme.accent}
              strokeWidth="2.2"
              strokeLinecap="round"
              className="transition-colors duration-1000"
            />
            <circle
              cx="48"
              cy="25.5"
              r="1.5"
              fill={activeTheme.accent}
              className="transition-colors duration-1000"
            />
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

            {/* "dekho" - Animated Liquid Color Sweep and Chromatic Flow */}
            <span className="relative inline-block ml-0.5 overflow-hidden">
              {/* Invisible anchor text to preserve typography metrics */}
              <span className="invisible select-none font-black tracking-tight font-sans">
                dekho
              </span>

              {/* Cross-fading and sweeping gradient layers for each theme */}
              {CIVIC_THEMES.map((themeItem, idx) => {
                const isCurrent = idx === currentThemeIndex;
                const isPrev = idx === prevThemeIndex;
                if (!isCurrent && !isPrev) return null;
                return (
                  <span
                    key={themeItem.id}
                    className={`absolute inset-0 bg-gradient-to-r ${
                      isDark ? themeItem.darkTextGradient : themeItem.textGradient
                    } bg-clip-text text-transparent font-black tracking-tight font-sans animate-logo-chroma transition-opacity duration-1000 ease-in-out select-none ${
                      isCurrent && isShifting ? "animate-color-sweep" : ""
                    }`}
                    style={{
                      opacity: isCurrent ? 1 : 0,
                      pointerEvents: "none",
                    }}
                  >
                    dekho
                  </span>
                );
              })}

              {/* Sweeping Light Sheen Flare across "dekho" during color shift */}
              {isShifting && (
                <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
                  <div className="w-full h-full bg-gradient-to-r from-transparent via-white/45 to-transparent animate-light-flare" />
                </div>
              )}
            </span>

            {/* Micro Live Sparkle with animated pop & rotation on color shift */}
            <Sparkles
              className={`h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0 ml-1 transition-colors duration-1000 ${
                isShifting ? "animate-sparkle-pop" : "animate-pulse"
              }`}
              style={{ color: activeTheme.accent }}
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
                  className={`animate-ping absolute inline-flex h-full w-full rounded-full transition-colors duration-1000 ${
                    isShifting ? "opacity-100 scale-125" : "opacity-75"
                  }`}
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
