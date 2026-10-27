// components/StatusBadge.tsx
"use client";

import React from "react";
import { OpenStatus } from "@/lib/types";
import { useLanguage } from "./LanguageContext";
import { Clock, AlertTriangle, Calendar, HelpCircle } from "lucide-react";

interface StatusBadgeProps {
  status: OpenStatus;
  nextChange?: string;
  banglaReason?: string;
  size?: "sm" | "md" | "lg";
  showSubtitle?: boolean;
}

export function StatusBadge({
  status,
  nextChange,
  banglaReason,
  size = "md",
  showSubtitle = true,
}: StatusBadgeProps) {
  const { lang } = useLanguage();

  let bg = "bg-emerald-500/10 text-emerald-700 border-emerald-300/80 dark:bg-emerald-950/60 dark:text-emerald-400 dark:border-emerald-700/80";
  let title = lang === "bn" ? "খোলা আছে" : "OPEN NOW";
  let icon = (
    <span className="relative flex h-2 w-2">
      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75"></span>
      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600 dark:bg-emerald-400"></span>
    </span>
  );

  switch (status) {
    case "OPEN":
      bg = "bg-emerald-500/10 text-emerald-700 border-emerald-300/80 dark:bg-emerald-950/60 dark:text-emerald-400 dark:border-emerald-700/80";
      title = lang === "bn" ? "খোলা আছে" : "OPEN NOW";
      icon = (
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600 dark:bg-emerald-400"></span>
        </span>
      );
      break;

    case "CLOSING_SOON":
      bg = "bg-amber-500/10 text-amber-700 border-amber-300/80 dark:bg-amber-950/60 dark:text-amber-400 dark:border-amber-700/80";
      title = lang === "bn" ? "শীঘ্রই বন্ধ হবে" : "CLOSING SOON";
      icon = (
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-500 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-600"></span>
        </span>
      );
      break;

    case "OPENING_SOON":
      bg = "bg-amber-500/10 text-amber-800 border-amber-300/80 dark:bg-amber-950/60 dark:text-amber-400 dark:border-amber-700/80";
      title = lang === "bn" ? "শীঘ্রই খুলবে" : "OPENING SOON";
      icon = <Clock className="h-3 w-3 text-amber-600" />;
      break;

    case "CLOSED":
      bg = "bg-rose-500/10 text-rose-700 border-rose-300/80 dark:bg-rose-950/60 dark:text-rose-400 dark:border-rose-800/80";
      title = lang === "bn" ? "এখন বন্ধ" : "CLOSED NOW";
      icon = <span className="h-2 w-2 rounded-full bg-rose-500" />;
      break;

    case "TEMPORARILY_CLOSED":
      bg = "bg-orange-500/10 text-orange-800 border-orange-300/80 dark:bg-orange-950/60 dark:text-orange-400 dark:border-orange-800/80";
      title = lang === "bn" ? "সাময়িক বন্ধ" : "TEMPORARILY CLOSED";
      icon = <AlertTriangle className="h-3 w-3 text-orange-600" />;
      break;

    case "HOLIDAY_CLOSED":
      bg = "bg-purple-500/10 text-purple-800 border-purple-300/80 dark:bg-purple-950/60 dark:text-purple-300 dark:border-purple-800/80";
      title = lang === "bn" ? "ছুটির দিন বন্ধ" : "HOLIDAY CLOSURE";
      icon = <Calendar className="h-3 w-3 text-purple-600" />;
      break;

    case "UNKNOWN":
      bg = "bg-zinc-500/10 text-zinc-700 border-zinc-300/80 dark:bg-zinc-800/60 dark:text-zinc-300 dark:border-zinc-700/80";
      title = lang === "bn" ? "অজানা / যাচাই করা হয়নি" : "UNVERIFIED";
      icon = <HelpCircle className="h-3 w-3 text-zinc-500 dark:text-zinc-400" />;
      break;
  }

  const subtitleText = lang === "bn" ? (banglaReason || nextChange) : (nextChange || banglaReason);

  const sizeClasses = {
    sm: "px-2.5 py-0.5 text-xs font-medium",
    md: "px-3 py-1 text-xs font-semibold",
    lg: "px-4 py-2 text-sm font-bold tracking-wide",
  }[size];

  return (
    <div className="flex flex-col items-start gap-1">
      <span
        className={`inline-flex items-center gap-1.5 rounded-full border shadow-xs transition-colors ${bg} ${sizeClasses}`}
      >
        {icon}
        <span>{title}</span>
      </span>
      {showSubtitle && subtitleText && (
        <span className="text-xs font-medium text-zinc-600 dark:text-zinc-400 pl-1">
          {subtitleText}
        </span>
      )}
    </div>
  );
}
