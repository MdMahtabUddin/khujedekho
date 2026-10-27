// components/BusinessCardSkeleton.tsx - Accessible Skeleton Loader for Business Cards
import React from "react";

export function BusinessCardSkeleton() {
  return (
    <div className="flex flex-col justify-between rounded-3xl border border-zinc-200/70 dark:border-zinc-800 bg-white/95 dark:bg-zinc-900/90 p-5 sm:p-6 shadow-sm animate-pulse space-y-4">
      <div>
        {/* Top Badges */}
        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            <div className="h-6 w-24 rounded-xl bg-zinc-200 dark:bg-zinc-800" />
            <div className="h-6 w-16 rounded-xl bg-zinc-200 dark:bg-zinc-800" />
          </div>
          <div className="h-8 w-8 rounded-xl bg-zinc-200 dark:bg-zinc-800" />
        </div>

        {/* Title */}
        <div className="mt-4 space-y-2">
          <div className="h-6 w-3/4 rounded-lg bg-zinc-200 dark:bg-zinc-800" />
          <div className="h-4 w-1/2 rounded-lg bg-zinc-100 dark:bg-zinc-850" />
        </div>

        {/* Status chip */}
        <div className="mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-800">
          <div className="h-7 w-28 rounded-full bg-zinc-200 dark:bg-zinc-800" />
        </div>

        {/* Hours & Address */}
        <div className="mt-3.5 space-y-2 rounded-2xl bg-zinc-50 dark:bg-zinc-850/50 p-3">
          <div className="h-4 w-5/6 rounded bg-zinc-200 dark:bg-zinc-800" />
          <div className="h-4 w-2/3 rounded bg-zinc-200 dark:bg-zinc-800" />
        </div>

        {/* Action Buttons */}
        <div className="mt-3.5 grid grid-cols-[1fr_1fr_auto] gap-2 pt-2 border-t border-zinc-100 dark:border-zinc-800">
          <div className="h-11 rounded-2xl bg-zinc-200 dark:bg-zinc-800" />
          <div className="h-11 rounded-2xl bg-zinc-200 dark:bg-zinc-800" />
          <div className="h-11 w-11 rounded-2xl bg-zinc-200 dark:bg-zinc-800" />
        </div>
      </div>

      {/* Footer */}
      <div className="mt-4 flex items-center justify-between pt-3 border-t border-zinc-100 dark:border-zinc-800">
        <div className="h-4 w-24 rounded bg-zinc-200 dark:bg-zinc-800" />
        <div className="h-4 w-16 rounded bg-zinc-200 dark:bg-zinc-800" />
      </div>
    </div>
  );
}
