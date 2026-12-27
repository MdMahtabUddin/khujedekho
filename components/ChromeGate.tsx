"use client";

// components/ChromeGate.tsx - Standalone sub-brand pages (কাগজপত্র, জীবনরেখা,
// স্বাস্থ্যবন্ধু, মোহর, সফরনামা, ঘুরে দেখো) render WITHOUT the site navbar/footer
// so each feels like its own brand page. Every other route keeps the full site
// chrome unchanged.

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export const STANDALONE_PATHS = new Set([
  "/gov_services",
  "/blood",
  "/health_info",
  "/gold",
  "/transit",
  "/tourist-places",
]);

export function isStandalonePath(pathname: string | null): boolean {
  if (!pathname) return false;
  // English international pages carry their own English chrome (EnShell).
  if (pathname === "/en" || pathname.startsWith("/en/")) return true;
  return STANDALONE_PATHS.has(pathname);
}

/** Renders children everywhere EXCEPT the standalone sub-brand pages. */
export function ChromeGate({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (isStandalonePath(pathname)) return null;
  return <>{children}</>;
}

/**
 * Page <main> shell: standalone pages drop the bottom padding that normally
 * clears the mobile bottom-nav, so nothing looks cut off or over-padded.
 */
export function MainShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const standalone = isStandalonePath(pathname);
  return (
    <main className={standalone ? "flex-1" : "flex-1 pb-20 md:pb-12"}>
      {children}
    </main>
  );
}
