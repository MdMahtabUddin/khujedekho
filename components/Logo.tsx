// components/Logo.tsx - Official Dynamic & Peaceful Animated KhujeDekho Identity (Sparkles Removed)
// Visual Motif: Precision Location Pin + Search Magnifier + Live 12-Dot Clock Dial ("সঠিক সময়ে সঠিক ঠিকানায়")
"use client";

import React, { useEffect, useState, useId } from "react";
import Link from "next/link";
import { useCivicTheme, CIVIC_THEMES } from "./CivicThemeContext";

interface LogoProps {
  size?: "sm" | "md" | "lg" | "xl" | "hero";
  showTagline?: boolean;
  iconOnly?: boolean;
  className?: string;
  asLink?: boolean;
  variant?: "default" | "dark" | "light" | "white" | "hero";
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
  const { themeIndex: ctxThemeIndex } = useCivicTheme();
  const effectiveIndex =
    typeof overrideThemeIndex === "number"
      ? overrideThemeIndex % CIVIC_THEMES.length
      : ctxThemeIndex;

  const [currentThemeIndex, setCurrentThemeIndex] = useState(effectiveIndex);
  const [prevThemeIndex, setPrevThemeIndex] = useState(effectiveIndex);
  const [isShifting, setIsShifting] = useState(false);

  useEffect(() => {
    if (effectiveIndex !== currentThemeIndex) {
      setPrevThemeIndex(currentThemeIndex);
      setCurrentThemeIndex(effectiveIndex);
      setIsShifting(true);
      const timer = setTimeout(() => setIsShifting(false), 1400);
      return () => clearTimeout(timer);
    }
  }, [effectiveIndex, currentThemeIndex]);

  const activeTheme = CIVIC_THEMES[currentThemeIndex] || CIVIC_THEMES[0];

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
      {/* ===================================================================== */}
      {/* 1. ORIGINAL PIN + SEARCH MAGNIFIER + 12-DOT CLOCK DIAL EMBLEM         */}
      {/* ===================================================================== */}
      <div
        className={`relative ${iconSizes[size]} shrink-0 transition-transform duration-500 ease-out group-hover:scale-105 select-none`}
      >
        {/* Peaceful Ambient Living Halo behind pin */}
        <div
          className="absolute -inset-1.5 rounded-full blur-md opacity-35 transition-colors duration-[1500ms] ease-in-out -z-10"
          style={{ backgroundColor: activeTheme.accent }}
        />

        <svg
          viewBox="0 0 100 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full overflow-visible"
          aria-hidden="true"
        >
          <defs>
            {CIVIC_THEMES.map((t, idx) => (
              <linearGradient
                key={t.id}
                id={`pin-grad-${uid}-${idx}`}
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
            fill={activeTheme.pinGradFrom}
            className="transition-colors duration-[1500ms] ease-in-out opacity-25"
          />

          {/* 2. Dual Cross-fading Location Pin Body */}
          {CIVIC_THEMES.map((t, idx) => {
            const isCurrent = idx === currentThemeIndex;
            const isPrev = idx === prevThemeIndex;
            if (!isCurrent && !isPrev) return null;
            return (
              <path
                key={t.id}
                d="M 50 100 C 42 86, 15 64, 15 42 A 35 35 0 1 1 85 42 C 85 64, 58 86, 50 100 Z"
                fill={`url(#pin-grad-${uid}-${idx})`}
                className="transition-opacity duration-[1500ms] ease-in-out"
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
            fill={activeTheme.accent}
            className="transition-colors duration-[1500ms] ease-in-out"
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

          {/* Peaceful Smooth Minute Hand */}
          <g
            style={{ transformOrigin: "48px 42px" }}
            className="animate-[spin_18s_linear_infinite]"
          >
            <line
              x1="48"
              y1="42"
              x2="48"
              y2="26"
              stroke={activeTheme.accent}
              strokeWidth="2.2"
              strokeLinecap="round"
              className="transition-colors duration-[1500ms] ease-in-out"
            />
            <circle
              cx="48"
              cy="25.5"
              r="1.5"
              fill={activeTheme.accent}
              className="transition-colors duration-[1500ms] ease-in-out"
            />
          </g>
        </svg>
      </div>

      {/* ===================================================================== */}
      {/* 2. BRAND WORDMARK: "khujedekho" (PEACEFUL COLOR SHIFT, NO SPARKLES)   */}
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

            {/* "dekho" - Peaceful Cross-Dissolving Multi-Color Flow (Sparkles Removed!) */}
            <span className="relative inline-block ml-0.5 overflow-hidden">
              <span className="opacity-0 select-none font-black tracking-tight font-sans">
                dekho
              </span>

              {CIVIC_THEMES.map((themeItem, idx) => {
                const isCurrent = idx === currentThemeIndex;
                const isPrev = idx === prevThemeIndex;
                if (!isCurrent && !isPrev) return null;
                return (
                  <span
                    key={themeItem.id}
                    aria-hidden="true"
                    className={`absolute inset-0 bg-gradient-to-r ${
                      isDark ? themeItem.darkTextGradient : themeItem.textGradient
                    } bg-clip-text text-transparent font-black tracking-tight font-sans animate-logo-chroma transition-opacity duration-[1500ms] ease-in-out select-none pointer-events-none ${
                      isCurrent && isShifting ? "animate-color-sweep" : ""
                    }`}
                    style={{ opacity: isCurrent ? 1 : 0 }}
                  >
                    dekho
                  </span>
                );
              })}
            </span>
          </div>

          {/* ================================================================= */}
          {/* 3. SLOGAN: "সঠিক সময়ে সঠিক ঠিকানায়"                              */}
          {/* ================================================================= */}
          {showTagline && (
            <div
              className={`flex items-center gap-1.5 pt-1 ${taglineSizes[size]} font-bold tracking-normal leading-none ${
                isDark ? "text-emerald-300/90" : "text-zinc-600 dark:text-zinc-300"
              }`}
            >
              <span className="relative flex h-1.5 w-1.5 shrink-0">
                <span
                  style={{ backgroundColor: activeTheme.accent }}
                  className="relative inline-flex rounded-full h-1.5 w-1.5 transition-colors duration-[1500ms] ease-in-out"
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
