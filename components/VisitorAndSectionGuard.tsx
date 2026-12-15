// components/VisitorAndSectionGuard.tsx - Real Device Visitor Telemetry + Global Section-Off Modal Guard
"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { Wrench } from "lucide-react";
import { useSectionSettings } from "@/components/SectionSettingsContext";
import { SectionSettings } from "@/lib/sectionSettingsTypes";
import { showMaintenanceWarning } from "@/components/MaintenanceWarningModal";

const ROUTE_TO_SECTION: {
  prefix: string;
  key: keyof SectionSettings;
  extraKey?: keyof SectionSettings;
  apiKey?: keyof SectionSettings;
  titleBn: string;
}[] = [
  { prefix: "/aj-saradin", key: "menuAjSaradin", apiKey: "apiAjSaradin", titleBn: "আজ সারাদিন লাইভ নিউজ" },
  { prefix: "/bajaar", key: "menuBajaar", apiKey: "apiBajaar", titleBn: "কাঁচাবাজার ও নিত্যপণ্য" },
  { prefix: "/tcb-trucks", key: "menuBajaar", apiKey: "apiBajaar", titleBn: "টিসিবি ট্রাক সেল" },
  { prefix: "/gold", key: "menuGold", apiKey: "apiForexGold", titleBn: "স্বর্ণ ও রূপার বাজারদর" },
  { prefix: "/forex", key: "menuForex", apiKey: "apiForexGold", titleBn: "ফরেক্স ও রেমিট্যান্স" },
  { prefix: "/transit-metro", key: "tabTransit", extraKey: "transitTabMetro", apiKey: "apiShohozBuses", titleBn: "মেট্রোরেল লাইভ ট্র্যাকিং" },
  { prefix: "/transit-buses", key: "tabTransit", extraKey: "transitTabBus", apiKey: "apiShohozBuses", titleBn: "ঢাকা বাস রুট ডিরেক্টরি" },
  { prefix: "/transit-trains", key: "tabTransit", extraKey: "transitTabTrain", titleBn: "আন্তঃনগর ট্রেন শিডিউল" },
  { prefix: "/transit-launches", key: "tabTransit", extraKey: "transitTabLaunch", titleBn: "সদরঘাট লঞ্চ শিডিউল" },
  { prefix: "/transit-flights", key: "tabTransit", extraKey: "transitTabPlane", titleBn: "ফ্লাইট ও বিমানবন্দর" },
  { prefix: "/live-tracking", key: "menuLiveTracking", titleBn: "ঢাকা লাইভ ট্র্যাকিং" },
  { prefix: "/add-business", key: "menuAddBusiness", titleBn: "প্রতিষ্ঠান যুক্ত করুন" },
  { prefix: "/fuel-cng", key: "menuCivicHub", titleBn: "জ্বালানি, সিএনজি ও এলপিজি" },
  { prefix: "/hospitals", key: "menuEmergency", apiKey: "apiHealthTelemetry", titleBn: "জরুরি হাসপাতাল ডিরেক্টরি" },
  { prefix: "/blood", key: "menuEmergency", apiKey: "apiHealthTelemetry", titleBn: "রক্তদান ও ব্লাড ব্যাংক" },
  { prefix: "/ambulance", key: "menuEmergency", apiKey: "apiHealthTelemetry", titleBn: "অ্যাম্বুলেন্স সেবা" },
  { prefix: "/emergency-helpline", key: "menuEmergency", titleBn: "জাতীয় জরুরি হেল্পলাইন" },
  { prefix: "/holidays", key: "menuCivicHub", titleBn: "সরকারি ছুটির ক্যালেন্ডার" },
  { prefix: "/post-codes", key: "menuCivicHub", apiKey: "apiBdOpenData", titleBn: "পোস্ট কোড ও ম্যাপ" },
  { prefix: "/tourist-places", key: "menuCivicHub", apiKey: "apiBdOpenData", titleBn: "পর্যটন ও দর্শনীয় স্থান" },
  { prefix: "/weather-aqi", key: "menuCivicHub", apiKey: "apiWeatherAqi", titleBn: "আবহাওয়া ও AQI" },
  { prefix: "/health_info", key: "govModHealthVaccine", apiKey: "apiHealthTelemetry", titleBn: "স্বাস্থ্য ও টিকা তথ্য" },
  { prefix: "/bppa-tenders", key: "govModPublicDemanded", apiKey: "apiGovMonitor", titleBn: "সরকারি ই-জিপি দরপত্র (BPPA)" },
  { prefix: "/gov-monitor", key: "menuGovServices", apiKey: "apiGovMonitor", titleBn: "সরকারি পোর্টাল মনিটর" },
  { prefix: "/gov-services-nid", key: "govModNid", apiKey: "apiCitizenServices", titleBn: "এনআইডি ও ভোটার সেবা" },
  { prefix: "/gov-services-passport", key: "govModPassport", apiKey: "apiCitizenServices", titleBn: "ই-পাসপোর্ট ও ভিসা" },
  { prefix: "/gov-services-bdris", key: "govModBdris", apiKey: "apiCitizenServices", titleBn: "জন্ম ও মৃত্যু নিবন্ধন" },
  { prefix: "/gov-services-brta", key: "govModBrta", apiKey: "apiCitizenServices", titleBn: "বিআরটিএ ও ড্রাইভিং লাইসেন্স" },
  { prefix: "/gov-services-land_mutation", key: "govModLandMutation", apiKey: "apiCitizenServices", titleBn: "ভূমি ও নামজারি সেবা" },
  { prefix: "/gov-services-tax_bills", key: "govModTaxBills", apiKey: "apiCitizenServices", titleBn: "আয়কর ও ইউটিলিটি বিল" },
  { prefix: "/gov-services-gd_police", key: "govModGdPolice", apiKey: "apiCitizenServices", titleBn: "পুলিশ ক্লিয়ারেন্স ও জিডি" },
  { prefix: "/gov-services-police-services", key: "govModGdPolice", apiKey: "apiCitizenServices", titleBn: "পুলিশ সেবা ও অনলাইন জিডি" },
  { prefix: "/gov-services-education", key: "govModEducation", apiKey: "apiEducationNotices", titleBn: "শিক্ষা ও বোর্ড ফলাফল" },
  { prefix: "/gov-services-jobs", key: "govModJobs", apiKey: "apiGovJobs", titleBn: "সরকারি চাকরি ও সার্কুলার" },
  { prefix: "/gov-services-bmet", key: "govModBmet", apiKey: "apiCitizenServices", titleBn: "বিএমইটি ও প্রবাসী সেবা" },
  { prefix: "/gov-services-prizebond", key: "govModPrizebond", apiKey: "apiCitizenServices", titleBn: "প্রাইজবন্ড ড্র ও ফলাফল" },
  { prefix: "/gov-services-share_market", key: "govModShareMarket", apiKey: "apiShareMarket", titleBn: "শেয়ার বাজার (DSE/CSE)" },
  { prefix: "/gov-services-dncrp", key: "govModDncrp", apiKey: "apiCitizenServices", titleBn: "ভোক্তা অধিকার অভিযোগ" },
  { prefix: "/gov-services-public_demanded", key: "govModPublicDemanded", apiKey: "apiCitizenServices", titleBn: "জনপ্রিয় সরকারি সেবা" },
  { prefix: "/gov-services-smart_tools", key: "govModSmartTools", titleBn: "স্মার্ট নাগরিক টুলস" },
  { prefix: "/gov-services", key: "menuGovServices", apiKey: "apiCitizenServices", titleBn: "জাতীয় সরকারি সেবা হাব" },
];

const TELEMETRY_EXCLUDED_PREFIXES = ["/sentu", "/admin", "/api", "/login", "/register", "/blocked"];

function isTelemetryExcludedPath(path: string): boolean {
  const clean = path.split("?")[0].split("#")[0];
  return TELEMETRY_EXCLUDED_PREFIXES.some(
    (prefix) => clean === prefix || clean.startsWith(prefix + "/")
  );
}

function getOrCreateDeviceId(): { deviceId: string; hasStoredId: boolean } {
  if (typeof window === "undefined") {
    return { deviceId: "kd_server_render", hasStoredId: false };
  }
  const KEY = "kd_device_id_v2";
  try {
    const existing = window.localStorage.getItem(KEY);
    if (existing && /^kd_[A-Za-z0-9-]{16,80}$/.test(existing)) {
      return { deviceId: existing, hasStoredId: true };
    }
  } catch {
    // Storage may be unavailable in private/blocked contexts.
  }

  // A random first-party browser-profile ID. The previous deterministic
  // fingerprint made many different phones with the same model/browser/screen
  // collapse into one "unique visitor".
  const randomPart =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}-${Math.random()
          .toString(36)
          .slice(2)}`;
  const deviceId = `kd_${randomPart}`;
  try {
    window.localStorage.setItem(KEY, deviceId);
  } catch {
    // The hit can still be recorded for this page load.
  }
  return { deviceId, hasStoredId: false };
}

type QueuedHit = { path: string; isNewSession: boolean };
type TelemetryPayload = {
  deviceId: string;
  hasStoredId: boolean;
  hits: QueuedHit[];
};

const telemetryQueue: QueuedHit[] = [];
let telemetryIdentity: { deviceId: string; hasStoredId: boolean } | null = null;
let telemetryTimer: ReturnType<typeof setTimeout> | null = null;
let telemetryListenersInstalled = false;
let telemetryFirstHitSent = false;

function flushTelemetryQueue() {
  if (telemetryTimer) {
    clearTimeout(telemetryTimer);
    telemetryTimer = null;
  }
  if (!telemetryIdentity || telemetryQueue.length === 0) return;
  const payload: TelemetryPayload = {
    ...telemetryIdentity,
    hits: telemetryQueue.splice(0, telemetryQueue.length),
  };
  telemetryFirstHitSent = true;
  const body = JSON.stringify(payload);
  try {
    if (navigator.sendBeacon) {
      const sent = navigator.sendBeacon(
        "/api/admin/telemetry",
        new Blob([body], { type: "application/json" })
      );
      if (sent) return;
    }
  } catch {
    // fall through to keepalive fetch
  }
  fetch("/api/admin/telemetry", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
    keepalive: true,
  }).catch(() => {});
}

function queueTelemetryHit(
  identity: { deviceId: string; hasStoredId: boolean },
  hit: QueuedHit
) {
  telemetryIdentity = identity;
  telemetryQueue.push(hit);
  if (!telemetryListenersInstalled) {
    telemetryListenersInstalled = true;
    window.addEventListener("pagehide", flushTelemetryQueue);
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden") flushTelemetryQueue();
    });
  }
  if (telemetryQueue.length >= 10) {
    flushTelemetryQueue();
    return;
  }
  if (!telemetryTimer) {
    // Send the first hit quickly so /sentu active-now is meaningful, then
    // batch later SPA pageviews for up to 15 seconds to protect usage.
    // pagehide/visibility-hidden still flushes immediately.
    const delayMs = telemetryFirstHitSent ? 15_000 : 2_000;
    telemetryTimer = setTimeout(flushTelemetryQueue, delayMs);
  }
}

function findDisabledSectionForPath(
  path: string,
  isSectionEnabled: (key: keyof SectionSettings) => boolean
) {
  const clean = path.split("?")[0].split("#")[0];
  if (
    clean.startsWith("/sentu") ||
    clean.startsWith("/admin") ||
    clean.startsWith("/login")
  ) {
    return null;
  }
  for (const rule of ROUTE_TO_SECTION) {
    if (clean === rule.prefix || clean.startsWith(rule.prefix + "/")) {
      const sectionOff =
        !isSectionEnabled(rule.key) ||
        (rule.extraKey ? !isSectionEnabled(rule.extraKey) : false);
      const apiOff = rule.apiKey ? !isSectionEnabled(rule.apiKey) : false;
      if (sectionOff || apiOff) {
        return { ...rule, isApiUpgrade: apiOff && !sectionOff };
      }
      return null;
    }
  }
  return null;
}

export default function VisitorAndSectionGuard() {
  const pathname = usePathname() || "/";
  const { isSectionEnabled, settings, loading } = useSectionSettings();
  const lastTrackedRef = useRef<string>("");

  // 1. Track real page visit per unique deviceId (skip automated bots / headless crawlers)
  useEffect(() => {
    if (typeof window === "undefined") return;
    const nav = window.navigator as Navigator & { webdriver?: boolean };
    if (
      nav?.webdriver ||
      /bot|crawl|spider|slurp|googlebot|bingbot|google-inspectiontool|headlesschrome|puppeteer|playwright|lighthouse|pagespeed|ahrefs|semrush|yandex|duckduck|applebot|facebookexternalhit|twitterbot|whatsapp|telegrambot|gptbot|claudebot|bytespider/i.test(
        nav?.userAgent || ""
      )
    ) {
      return;
    }
    if (isTelemetryExcludedPath(pathname)) {
      // Flush any queued public-page hits before entering admin/auth areas,
      // but never count the admin/auth page itself as a visitor pageview.
      flushTelemetryQueue();
      lastTrackedRef.current = pathname;
      return;
    }
    if (lastTrackedRef.current === pathname) return;
    lastTrackedRef.current = pathname;

    const { deviceId, hasStoredId } = getOrCreateDeviceId();
    const isNewSession = !window.sessionStorage.getItem("kd_session_started");
    if (isNewSession) {
      try {
        window.sessionStorage.setItem("kd_session_started", "1");
      } catch {
        // ignore
      }
    }

    queueTelemetryHit(
      { deviceId, hasStoredId },
      { path: pathname, isNewSession }
    );
  }, [pathname]);

  // 2. Direct URL visit guard for disabled routes
  useEffect(() => {
    if (loading) return;
    const disabled = findDisabledSectionForPath(pathname, isSectionEnabled);
    if (disabled) {
      showMaintenanceWarning(
        disabled.titleBn,
        settings.maintenanceNoticeText ||
          "অ্যাডমিন কর্তৃক এই সেকশনটি সাময়িকভাবে বন্ধ রাখা হয়েছে।",
        "শীঘ্রই পুনরায় চালু হবে"
      );
    }
  }, [pathname, loading, isSectionEnabled, settings.maintenanceNoticeText]);

  // 3. Global click interceptor on any <a> linking to a disabled section
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href || href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:") || href.startsWith("#")) {
        return;
      }

      const disabled = findDisabledSectionForPath(href, isSectionEnabled);
      if (disabled) {
        e.preventDefault();
        e.stopPropagation();
        showMaintenanceWarning(
          disabled.titleBn,
          settings.maintenanceNoticeText ||
            "অ্যাডমিন কর্তৃক এই সেকশনটি সাময়িকভাবে বন্ধ রাখা হয়েছে।",
          "শীঘ্রই পুনরায় চালু হবে"
        );
      }
    };

    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, [isSectionEnabled, settings.maintenanceNoticeText]);

  const disabledCurrent = !loading ? findDisabledSectionForPath(pathname, isSectionEnabled) : null;

  if (!disabledCurrent) return null;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-4">
      <div className="rounded-2xl border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/50 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-amber-950 dark:text-amber-200 shadow-xs">
        <div className="flex items-center gap-2.5">
          <Wrench className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0" />
          <div>
            <span className="font-black">সিস্টেম আপগ্রেডেশন চলছে ({disabledCurrent.titleBn}): </span>
            <span>
              {settings.maintenanceNoticeText ||
                "এই পেজের লাইভ ডেটা এপিআই/সেকশন অ্যাডমিন কর্তৃক সাময়িকভাবে আপগ্রেডের জন্য বন্ধ রাখা হয়েছে।"}
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={() =>
            showMaintenanceWarning(
              disabledCurrent.titleBn,
              settings.maintenanceNoticeText ||
                "এই পেজের লাইভ ডেটা এপিআই অ্যাডমিন কর্তৃক আপগ্রেডের জন্য সাময়িকভাবে বন্ধ রাখা হয়েছে।",
              "শীঘ্রই পুনরায় চালু হবে"
            )
          }
          className="px-3 py-1 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-[11px] shrink-0 self-start sm:self-auto cursor-pointer"
        >
          বিস্তারিত দেখুন
        </button>
      </div>
    </div>
  );
}
