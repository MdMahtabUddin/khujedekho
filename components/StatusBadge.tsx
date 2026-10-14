// components/StatusBadge.tsx
"use client";

import React from "react";
import { OpenStatus } from "@/lib/types";
import { useLanguage } from "./LanguageContext";
import { Clock, AlertTriangle, Calendar, CheckCircle2, XCircle } from "lucide-react";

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

  let bg = "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-800";
  let dotBg = "bg-emerald-500 animate-pulse";
  let title = lang === "bn" ? "খোলা আছে" : "OPEN NOW";
  let icon = <span className={`h-2.5 w-2.5 rounded-full ${dotBg}`} />;

  switch (status) {
    case "OPEN":
      bg = "bg-emerald-50 text-emerald-700 border-emerald-300 dark:bg-emerald-950/50 dark:text-emerald-400 dark:border-emerald-800";
      dotBg = "bg-emerald-500 animate-pulse";
      title = lang === "bn" ? "খোলা আছে" : "OPEN NOW";
      icon = <span className={`h-2.5 w-2.5 rounded-full ${dotBg}`} />;
      break;

    case "CLOSING_SOON":
      bg = "bg-amber-50 text-amber-700 border-amber-300 dark:bg-amber-950/50 dark:text-amber-400 dark:border-amber-800";
      dotBg = "bg-amber-500 animate-ping";
      title = lang === "bn" ? "শীঘ্রই বন্ধ হবে" : "CLOSING SOON";
      icon = <Clock className="h-3.5 w-3.5 text-amber-600 animate-spin" style={{ animationDuration: "6s" }} />;
      break;

    case "OPENING_SOON":
      bg = "bg-amber-50 text-amber-800 border-amber-300 dark:bg-amber-950/50 dark:text-amber-400 dark:border-amber-800";
      dotBg = "bg-amber-500";
      title = lang === "bn" ? "শীঘ্রই খুলবে" : "OPENING SOON";
      icon = <Clock className="h-3.5 w-3.5 text-amber-600" />;
      break;

    case "CLOSED":
      bg = "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/40 dark:text-rose-400 dark:border-rose-900";
      dotBg = "bg-rose-500";
      title = lang === "bn" ? "এখন বন্ধ" : "CLOSED NOW";
      icon = <XCircle className="h-3.5 w-3.5 text-rose-600" />;
      break;

    case "TEMPORARILY_CLOSED":
      bg = "bg-orange-50 text-orange-800 border-orange-300 dark:bg-orange-950/50 dark:text-orange-400 dark:border-orange-800";
      dotBg = "bg-orange-500";
      title = lang === "bn" ? "সাময়িক বন্ধ" : "TEMPORARILY CLOSED";
      icon = <AlertTriangle className="h-3.5 w-3.5 text-orange-600" />;
      break;

    case "HOLIDAY_CLOSED":
      bg = "bg-purple-50 text-purple-800 border-purple-200 dark:bg-purple-950/40 dark:text-purple-300 dark:border-purple-800";
      dotBg = "bg-purple-500";
      title = lang === "bn" ? "ছুটির দিন বন্ধ" : "HOLIDAY CLOSURE";
      icon = <Calendar className="h-3.5 w-3.5 text-purple-600" />;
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
