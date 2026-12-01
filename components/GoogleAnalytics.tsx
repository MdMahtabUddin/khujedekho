"use client";

import Script from "next/script";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useRef, Suspense } from "react";

// Primary GA4 property for khujedekho.xyz (Measurement ID shown in GA dashboard)
export const GA_TRACKING_ID = "G-W0VLDLQQHQ";
// Legacy property kept so historical reporting continues (override via env if needed)
const LEGACY_GA_ID = process.env.NEXT_PUBLIC_GA_ID || "G-K8EK0Z8EVC";

const GA_IDS = Array.from(new Set([GA_TRACKING_ID, LEGACY_GA_ID].filter(Boolean)));

type GtagWindow = Window & { gtag?: (...args: unknown[]) => void };

function AnalyticsTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isFirstRun = useRef(true);

  useEffect(() => {
    // Initial page_view is already sent by the inline config script; only track client-side navigations
    if (isFirstRun.current) {
      isFirstRun.current = false;
      return;
    }
    const w = window as GtagWindow;
    if (!w.gtag) return;
    const url = pathname + (searchParams?.toString() ? `?${searchParams.toString()}` : "");
    for (const id of GA_IDS) {
      w.gtag("event", "page_view", {
        send_to: id,
        page_path: url,
        page_location: window.location.href,
        page_title: document.title,
      });
    }
  }, [pathname, searchParams]);

  return null;
}

export function GoogleAnalytics() {
  if (GA_IDS.length === 0) return null;

  const configLines = GA_IDS.map((id) => `gtag('config', '${id}');`).join("\n");

  return (
    <>
      <Script
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`}
      />
      <Script
        id="google-analytics-init"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            ${configLines}
          `,
        }}
      />
      <Suspense fallback={null}>
        <AnalyticsTracker />
      </Suspense>
    </>
  );
}
