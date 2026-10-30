// components/CivicThemeContext.tsx - Shared Dynamic Civic Telemetry & Ambient Color Sync
"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export interface CivicTheme {
  id: string;
  name: string;
  banglaLabel: string;
  pinGradFrom: string;
  pinGradTo: string;
  accent: string;
  beamGradient: string;
  glowRgba: string;
  textGradient: string;
  darkTextGradient: string;
}

export const CIVIC_THEMES: CivicTheme[] = [
  {
    id: "civic",
    name: "Civic Services",
    banglaLabel: "নাগরিক সেবা ও শহর নির্দেশিকা",
    pinGradFrom: "#059669",
    pinGradTo: "#0d9488",
    accent: "#10b981",
    beamGradient: "from-emerald-500 via-teal-400 to-cyan-400",
    glowRgba: "rgba(16, 185, 129, 0.15)",
    textGradient: "from-emerald-600 via-teal-600 to-emerald-700",
    darkTextGradient: "from-emerald-400 via-teal-300 to-emerald-300",
  },
  {
    id: "transit",
    name: "Transit & Travel",
    banglaLabel: "মেট্রোরেল, বাস ও বাংলাদেশ রেলওয়ে",
    pinGradFrom: "#0284c7",
    pinGradTo: "#2563eb",
    accent: "#38bdf8",
    beamGradient: "from-sky-500 via-blue-500 to-indigo-500",
    glowRgba: "rgba(56, 189, 248, 0.15)",
    textGradient: "from-sky-600 via-blue-600 to-indigo-600",
    darkTextGradient: "from-sky-400 via-blue-300 to-cyan-300",
  },
  {
    id: "health",
    name: "Emergency & Health",
    banglaLabel: "জরুরি হাসপাতাল, রক্ত ও অ্যাম্বুলেন্স",
    pinGradFrom: "#e11d48",
    pinGradTo: "#f43f5e",
    accent: "#fb7185",
    beamGradient: "from-rose-500 via-pink-500 to-red-500",
    glowRgba: "rgba(244, 63, 94, 0.15)",
    textGradient: "from-rose-600 via-pink-600 to-rose-700",
    darkTextGradient: "from-rose-400 via-pink-300 to-rose-300",
  },
  {
    id: "bajaar",
    name: "Bajaar & Utility",
    banglaLabel: "দৈনিক কাঁচাবাজার দর, বিদ্যুৎ ও গ্যাস",
    pinGradFrom: "#d97706",
    pinGradTo: "#f59e0b",
    accent: "#fbbf24",
    beamGradient: "from-amber-500 via-orange-500 to-yellow-400",
    glowRgba: "rgba(245, 158, 11, 0.15)",
    textGradient: "from-amber-600 via-orange-600 to-amber-700",
    darkTextGradient: "from-amber-400 via-orange-300 to-yellow-300",
  },
  {
    id: "jobs",
    name: "Govt Jobs & Services",
    banglaLabel: "সরকারি চাকরি, সার্কুলার ও পোর্টাল",
    pinGradFrom: "#7c3aed",
    pinGradTo: "#6366f1",
    accent: "#a78bfa",
    beamGradient: "from-purple-500 via-indigo-500 to-violet-500",
    glowRgba: "rgba(139, 92, 246, 0.15)",
    textGradient: "from-purple-600 via-indigo-600 to-violet-700",
    darkTextGradient: "from-purple-400 via-indigo-300 to-violet-300",
  },
];

interface CivicThemeContextType {
  themeIndex: number;
  theme: CivicTheme;
  setThemeIndex: (index: number) => void;
}

const CivicThemeContext = createContext<CivicThemeContextType>({
  themeIndex: 0,
  theme: CIVIC_THEMES[0],
  setThemeIndex: () => {},
});

export function CivicThemeProvider({ children }: { children: React.ReactNode }) {
  // Smoothly rotate civic color theme every 7.5 seconds for a relaxing, luxurious UX
  const [themeIndex, setThemeIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setThemeIndex((prev) => (prev + 1) % CIVIC_THEMES.length);
    }, 7500);
    return () => clearInterval(timer);
  }, []);

  return (
    <CivicThemeContext.Provider
      value={{
        themeIndex,
        theme: CIVIC_THEMES[themeIndex],
        setThemeIndex,
      }}
    >
      {children}
    </CivicThemeContext.Provider>
  );
}

export function useCivicTheme() {
  return useContext(CivicThemeContext);
}
