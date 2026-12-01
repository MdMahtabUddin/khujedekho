// components/BrandIntroPreloader.tsx - Peaceful Pre-Page Brand Logo Intro Animation
"use client";

import React, { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { CIVIC_THEMES } from "./CivicThemeContext";

const SESSION_KEY = "khujedekho_peaceful_intro_shown_v1";

export function BrandIntroPreloader() {
  const [visible, setVisible] = useState(false);
  const [entered, setEntered] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [introThemeIdx, setIntroThemeIdx] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Skip for search crawlers and reduced-motion accessibility settings
    const ua = navigator.userAgent || "";
    const isBot =
      /bot|crawl|spider|slurp|google|bing|yandex|duckduck|facebook|twitter|whatsapp/i.test(ua);
    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (isBot || prefersReduced) return;

    try {
      if (window.sessionStorage.getItem(SESSION_KEY) === "1") {
        return;
      }
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Proceed once if sessionStorage is restricted
    }

    setVisible(true);

    // Gentle entrance frame
    const enterTimer = window.setTimeout(() => {
      setEntered(true);
    }, 40);

    // Peaceful color flow across "dekho" & pin during intro (Emerald -> Sky -> Gold -> Emerald)
    const paletteSequence = [0, 1, 5, 0];
    let step = 0;
    const colorTimer = window.setInterval(() => {
      step = (step + 1) % paletteSequence.length;
      setIntroThemeIdx(paletteSequence[step]);
    }, 520);

    // Begin smooth velvet fade-out
    const exitTimer = window.setTimeout(() => {
      setExiting(true);
    }, 1950);

    // Unmount cleanly after fade completes
    const removeTimer = window.setTimeout(() => {
      setVisible(false);
    }, 2550);

    return () => {
      window.clearTimeout(enterTimer);
      window.clearInterval(colorTimer);
      window.clearTimeout(exitTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (!visible) return null;

  const activeAccent = (CIVIC_THEMES[introThemeIdx] || CIVIC_THEMES[0]).accent;

  const dismissEarly = () => {
    setExiting(true);
    window.setTimeout(() => setVisible(false), 450);
  };

  return (
    <div
      onClick={dismissEarly}
      aria-hidden="true"
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#03130e] text-white select-none transition-all duration-[600ms] ease-out ${
        exiting ? "opacity-0 scale-[1.02] pointer-events-none" : "opacity-100 scale-100"
      }`}
    >
      {/* Serene Breathing Ambient Halo */}
      <div
        className="absolute h-72 w-72 sm:h-96 sm:w-96 rounded-full blur-3xl opacity-20 transition-colors duration-[1000ms] ease-in-out pointer-events-none"
        style={{ backgroundColor: activeAccent }}
      />

      {/* Delicate Concentric Ripple Ring */}
      <div
        className={`absolute h-44 w-44 sm:h-56 sm:w-56 rounded-full border border-white/[0.06] transition-all duration-[1600ms] ease-out pointer-events-none ${
          entered ? "scale-125 opacity-100" : "scale-75 opacity-0"
        }`}
      />

      {/* Centered Logo & Peaceful Reveal */}
      <div
        className={`relative z-10 flex flex-col items-center gap-6 px-6 transition-all duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          entered ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-3 scale-95"
        }`}
      >
        <Logo
          size="hero"
          variant="dark"
          asLink={false}
          showTagline={true}
          overrideThemeIndex={introThemeIdx}
        />

        {/* Whisper-thin Peaceful Loading Progress Line */}
        <div className="w-36 sm:w-44 h-[2px] rounded-full bg-white/10 overflow-hidden">
          <div
            style={{
              width: entered ? "100%" : "0%",
              backgroundColor: activeAccent,
            }}
            className="h-full rounded-full transition-all duration-[1850ms] ease-out"
          />
        </div>
      </div>
    </div>
  );
}
