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
    glowRgba: "rgba(16, 185, 129, 0.2)",
    textGradient: "from-emerald-600 via-teal-500 to-emerald-700",
    darkTextGradient: "from-emerald-400 via-teal-300 to-emerald-200",
  },
  {
    id: "transit",
    name: "Transit & Travel",
    banglaLabel: "মেট্রোরেল, বাস ও বাংলাদেশ রেলওয়ে",
    pinGradFrom: "#0284c7",
    pinGradTo: "#06b6d4",
    accent: "#38bdf8",
    beamGradient: "from-sky-500 via-cyan-400 to-blue-500",
    glowRgba: "rgba(56, 189, 248, 0.2)",
    textGradient: "from-sky-600 via-cyan-500 to-blue-600",
    darkTextGradient: "from-sky-400 via-cyan-300 to-blue-200",
  },
  {
    id: "health",
    name: "Emergency & Health",
    banglaLabel: "জরুরি হাসপাতাল, রক্ত ও অ্যাম্বুলেন্স",
    pinGradFrom: "#e11d48",
    pinGradTo: "#f43f5e",
    accent: "#fb7185",
    beamGradient: "from-rose-500 via-red-500 to-pink-500",
    glowRgba: "rgba(244, 63, 94, 0.2)",
    textGradient: "from-rose-600 via-pink-500 to-red-600",
    darkTextGradient: "from-rose-400 via-pink-300 to-red-200",
  },
  {
    id: "bajaar",
    name: "Bajaar & Utility",
    banglaLabel: "দৈনিক কাঁচাবাজার দর, বিদ্যুৎ ও গ্যাস",
    pinGradFrom: "#d97706",
    pinGradTo: "#ea580c",
    accent: "#f59e0b",
    beamGradient: "from-amber-500 via-orange-500 to-yellow-400",
    glowRgba: "rgba(245, 158, 11, 0.2)",
    textGradient: "from-amber-600 via-orange-500 to-yellow-600",
    darkTextGradient: "from-amber-400 via-orange-300 to-yellow-200",
  },
  {
    id: "jobs",
    name: "Govt Jobs & Services",
    banglaLabel: "সরকারি চাকরি, সার্কুলার ও পোর্টাল",
    pinGradFrom: "#6366f1",
    pinGradTo: "#7c3aed",
    accent: "#818cf8",
    beamGradient: "from-indigo-500 via-purple-500 to-violet-500",
    glowRgba: "rgba(99, 102, 241, 0.2)",
    textGradient: "from-indigo-600 via-purple-500 to-violet-700",
    darkTextGradient: "from-indigo-400 via-purple-300 to-violet-200",
  },
  {
    id: "gold",
    name: "Forex & Gold Market",
    banglaLabel: "স্বর্ণের বাজারদর, রেমিট্যান্স ও বৈদেশিক মুদ্রা",
    pinGradFrom: "#ca8a04",
    pinGradTo: "#eab308",
    accent: "#facc15",
    beamGradient: "from-yellow-500 via-amber-400 to-orange-400",
    glowRgba: "rgba(234, 179, 8, 0.2)",
    textGradient: "from-yellow-600 via-amber-500 to-amber-700",
    darkTextGradient: "from-yellow-300 via-amber-300 to-yellow-100",
  },
  {
    id: "tech",
    name: "Technology & AI",
    banglaLabel: "ডিজিটাল সেবা, প্রযুক্তি ও স্মার্ট টুলস",
    pinGradFrom: "#a21caf",
    pinGradTo: "#ec4899",
    accent: "#f472b6",
    beamGradient: "from-fuchsia-500 via-pink-500 to-rose-400",
    glowRgba: "rgba(217, 70, 239, 0.2)",
    textGradient: "from-fuchsia-600 via-pink-500 to-rose-600",
    darkTextGradient: "from-fuchsia-400 via-pink-300 to-rose-200",
  },
  {
    id: "highway",
    name: "Highways & Regional Buses",
    banglaLabel: "আন্তঃজেলা দূরপাল্লা বাস ও ফেরি রুট",
    pinGradFrom: "#1d4ed8",
    pinGradTo: "#3b82f6",
    accent: "#60a5fa",
    beamGradient: "from-blue-600 via-indigo-500 to-sky-400",
    glowRgba: "rgba(37, 99, 235, 0.2)",
    textGradient: "from-blue-600 via-indigo-500 to-sky-600",
    darkTextGradient: "from-blue-400 via-indigo-300 to-sky-200",
  },
  {
    id: "weather",
    name: "Live Weather & Climate",
    banglaLabel: "লাইভ আবহাওয়া রাডার, বায়ুমান ও কৃষি",
    pinGradFrom: "#047857",
    pinGradTo: "#10b981",
    accent: "#34d399",
    beamGradient: "from-emerald-500 via-teal-400 to-green-400",
    glowRgba: "rgba(16, 185, 129, 0.2)",
    textGradient: "from-emerald-600 via-green-500 to-teal-600",
    darkTextGradient: "from-emerald-300 via-teal-200 to-green-100",
  },
  {
    id: "tourism",
    name: "Tourism & Heritage",
    banglaLabel: "দর্শনীয় স্থান, রিসোর্ট ও ট্যুরিজম গাইড",
    pinGradFrom: "#be123c",
    pinGradTo: "#f97316",
    accent: "#fb7185",
    beamGradient: "from-rose-500 via-orange-500 to-amber-400",
    glowRgba: "rgba(244, 63, 94, 0.2)",
    textGradient: "from-rose-600 via-orange-500 to-red-600",
    darkTextGradient: "from-rose-400 via-orange-300 to-amber-200",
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
  // Smoothly rotate civic color theme every 5.5 seconds for a relaxing, modern international UX
  const [themeIndex, setThemeIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setThemeIndex((prev) => (prev + 1) % CIVIC_THEMES.length);
    }, 5500);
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
