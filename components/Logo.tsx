// components/Logo.tsx - Official Peaceful Color-Flowing KhujeDekho Brand Identity (No Sparkles)
// Visual Motif: Location Pin + Search Magnifier + Clock Dial ("সঠিক সময়ে সঠিক ঠিকানায়")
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

  useEffect(() => {
    if (effectiveIndex !== currentThemeIndex) {
      setPrevThemeIndex(currentThemeIndex);
      setCurrentThemeIndex(effectiveIndex);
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
    hero: "text-xs sm:text-sm",
  };

  const isDark = variant === "dark" || variant === "white" || variant === "hero";

  const content = (
    <div className={`group inline-flex items-center gap-2.5 sm:gap-3 select-none ${className}`}>
      {/* ===================================================================== */}
      {/* 1. PEACEFUL COLOR-SHIFTING EMBLEM: PIN + SEARCH MAGNIFIER + CLOCK     */}
      {/* ===================================================================== */}
      <div
        className={`relative ${iconSizes[size]} shrink-0 transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
      >
        {/* Soft Peaceful Ambient Halo */}
        <div
          className="absolute -inset-1.5 rounded-full blur-md opacity-25 transition-colors duration-[1800ms] ease-in-out -z-10"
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
              <feDropShadow dx="0" dy="2" stdDeviation="2.5" floodColor="#0f172a" floodOpacity="0.16" />
            </filter>
          </defs>

          {/* Soft Oval Ground Shadow */}
          <ellipse
            cx="50"
            cy="110"
            rx="17"
            ry="3.5"
            fill={activeTheme.pinGradFrom}
            className="transition-colors duration-[1800ms] ease-in-out opacity-20"
          />

          {/* Smooth Cross-Dissolving Location Pin Body */}
          {CIVIC_THEMES.map((t, idx) => {
            const isCurrent = idx === currentThemeIndex;
            const isPrev = idx === prevThemeIndex;
            if (!isCurrent && !isPrev) return null;
            return (
              <path
                key={t.id}
                d="M 50 100 C 42 86, 15 64, 15 42 A 35 35 0 1 1 85 42 C 85 64, 58 86, 50 100 Z"
                fill={`url(#pin-grad-${uid}-${idx})`}
                className="transition-opacity duration-[1800ms] ease-in-out"
                style={{ opacity: isCurrent ? 1 : 0 }}
              />
            );
          })}

          {/* Subtle Specular Highlight on Pin */}
          <path
            d="M 24 34 A 29 29 0 0 1 49 16"
            stroke="#ffffff"
            strokeWidth="2.2"
            strokeLinecap="round"
            className="opacity-35"
          />

          {/* Magnifying Search Handle */}
          <path
            d="M 64 58 L 76 70 A 4 4 0 0 1 70 76 L 58 64 Z"
            fill="#FFFFFF"
            stroke="#E2E8F0"
            strokeWidth="1.2"
          />
          <circle
            cx="73"
            cy="73"
            r="3"
            fill={activeTheme.accent}
            className="transition-colors duration-[1800ms] ease-in-out"
          />

          {/* Circular Lens Glass */}
          <circle
            cx="48"
            cy="42"
            r="22"
            fill="#FFFFFF"
            stroke="#F1F5F9"
            strokeWidth="2.2"
            filter={`url(#lens-shadow-${uid})`}
          />

          {/* Minimal Cardinal Clock Marks (Clean International Precision) */}
          {[0, 90, 180, 270].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const x = 48 + 16 * Math.sin(rad);
            const y = 42 - 16 * Math.cos(rad);
            return (
              <circle
                key={deg}
                cx={x}
                cy={y}
                r="1.35"
                fill="#64748B"
                className="opacity-65"
              />
            );
          })}

          {/* Hour Hand */}
          <line
            x1="48"
            y1="42"
            x2="48"
            y2="31"
            stroke="#0F172A"
            strokeWidth="2.6"
            strokeLinecap="round"
          />

          {/* Calm, Unhurried Minute Hand (Peaceful 28s Sweep) */}
          <g
            style={{ transformOrigin: "48px 42px" }}
            className="animate-[spin_28s_linear_infinite]"
          >
            <line
              x1="48"
              y1="42"
              x2="48"
              y2="27"
              stroke={activeTheme.pinGradFrom}
              strokeWidth="2.2"
              strokeLinecap="round"
              className="transition-colors duration-[1800ms] ease-in-out"
            />
          </g>

          {/* Center Pivot */}
          <circle cx="48" cy="42" r="2.6" fill="#0F172A" />
        </svg>
      </div>

      {/* ===================================================================== */}
      {/* 2. WORDMARK: "khujedekho" WITH PEACEFUL COLOR FLOW (NO SPARKLES)      */}
      {/* ===================================================================== */}
      {!iconOnly && (
        <div className="flex flex-col text-left">
          <div
            className={`flex items-baseline font-black tracking-tight ${textSizes[size]} leading-none`}
          >
            <span
              className={
                isDark
                  ? "text-white font-black tracking-tight font-sans"
                  : "text-zinc-900 dark:text-white font-black tracking-tight font-sans"
              }
            >
              khuje
            </span>

            {/* "dekho" - Peaceful Cross-Dissolving Multi-Theme Gradient */}
            <span className="relative inline-block ml-[1px]">
              {/* Single accessible text node for clean SEO & layout sizing */}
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
                    } bg-clip-text text-transparent font-black tracking-tight font-sans transition-opacity duration-[1800ms] ease-in-out select-none pointer-events-none`}
                    style={{ opacity: isCurrent ? 1 : 0 }}
                  >
                    dekho
                  </span>
                );
              })}
            </span>
          </div>

          {/* ================================================================= */}
          {/* 3. CALM SLOGAN: "সঠিক সময়ে সঠিক ঠিকানায়"                          */}
          {/* ================================================================= */}
          {showTagline && (
            <div
              className={`flex items-center gap-1.5 pt-1 ${taglineSizes[size]} font-semibold tracking-normal leading-none ${
                isDark ? "text-emerald-200/85" : "text-zinc-500 dark:text-zinc-400"
              }`}
            >
              <span
                style={{ backgroundColor: activeTheme.accent }}
                className="inline-flex rounded-full h-1.5 w-1.5 shrink-0 transition-colors duration-[1800ms] ease-in-out"
              />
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
        className="inline-flex items-center focus:outline-none"
      >
        {content}
      </Link>
    );
  }

  return content;
}
