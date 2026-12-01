// components/Logo.tsx - Clean International Modern Brand Identity for KhujeDekho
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
}

export function Logo({
  size = "md",
  showTagline = true,
  iconOnly = false,
  className = "",
  asLink = true,
  variant = "default",
}: LogoProps) {
  const uid = useId().replace(/:/g, "");

  const iconSizes = {
    sm: "h-8 w-8",
    md: "h-9 w-9",
    lg: "h-11 w-11",
    xl: "h-14 w-14",
    hero: "h-14 w-14 sm:h-16 sm:w-16",
  };

  const textSizes = {
    sm: "text-[17px]",
    md: "text-[19px]",
    lg: "text-2xl",
    xl: "text-3xl",
    hero: "text-3xl sm:text-4xl lg:text-5xl",
  };

  const taglineSizes = {
    sm: "text-[9.5px]",
    md: "text-[10.5px]",
    lg: "text-xs",
    xl: "text-xs sm:text-sm",
    hero: "text-xs sm:text-sm",
  };

  const isDarkSurface = variant === "dark" || variant === "white" || variant === "hero";

  const content = (
    <div className={`group inline-flex items-center gap-2.5 select-none ${className}`}>
      {/* ===================================================================== */}
      {/* 1. GEOMETRIC BRAND MARK: SQUIRCLE + SEARCH LENS + NAVIGATION COMPASS  */}
      {/* ===================================================================== */}
      <div
        className={`relative ${iconSizes[size]} shrink-0 transition-transform duration-200 group-hover:scale-[1.03]`}
      >
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id={`kd-bg-${uid}`}
              x1="4"
              y1="2"
              x2="36"
              y2="38"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#10B981" />
              <stop offset="55%" stopColor="#059669" />
              <stop offset="100%" stopColor="#064E3B" />
            </linearGradient>
          </defs>

          {/* Rounded-Square App Container */}
          <rect
            x="1.5"
            y="1.5"
            width="37"
            height="37"
            rx="10.5"
            fill={`url(#kd-bg-${uid})`}
          />

          {/* Crisp 1px Specular Inner Bezel */}
          <rect
            x="2"
            y="2"
            width="36"
            height="36"
            rx="10"
            stroke="#FFFFFF"
            strokeOpacity="0.2"
            strokeWidth="1"
          />

          {/* Precision Search Lens Ring */}
          <circle
            cx="18"
            cy="18"
            r="8.2"
            stroke="#FFFFFF"
            strokeWidth="2.8"
          />

          {/* Geometric 45° Search Handle */}
          <path
            d="M24.1 24.1L29.8 29.8"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* North-East Discovery / Location Compass Dart inside Lens */}
          <path
            d="M21.6 14.4L19.0 21.7L17.5 18.5L14.3 17.0L21.6 14.4Z"
            fill="#A7F3D0"
          />
        </svg>
      </div>

      {/* ===================================================================== */}
      {/* 2. CLEAN INTERNATIONAL WORDMARK + SUBTITLE                            */}
      {/* ===================================================================== */}
      {!iconOnly && (
        <div className="flex flex-col text-left justify-center">
          <div
            className={`flex items-baseline font-extrabold tracking-[-0.03em] leading-none ${textSizes[size]}`}
          >
            <span
              className={
                isDarkSurface
                  ? "text-white"
                  : "text-zinc-950 dark:text-white"
              }
            >
              Khuje
            </span>
            <span
              className={
                isDarkSurface
                  ? "text-emerald-400"
                  : "text-emerald-600 dark:text-emerald-400"
              }
            >
              Dekho
            </span>
          </div>

          {showTagline && (
            <span
              className={`mt-1 block font-medium tracking-normal leading-none whitespace-nowrap ${taglineSizes[size]} ${
                isDarkSurface
                  ? "text-zinc-400"
                  : "text-zinc-500 dark:text-zinc-400"
              }`}
            >
              সঠিক সময়ে সঠিক ঠিকানায়
            </span>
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
