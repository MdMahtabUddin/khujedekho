// components/VisitorAndSectionGuard.tsx - Real Device Visitor Telemetry + Global Section-Off Modal Guard
"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useSectionSettings } from "@/components/SectionSettingsContext";
import { SectionSettings } from "@/lib/sectionSettingsTypes";
import { showMaintenanceWarning } from "@/components/MaintenanceWarningModal";

const ROUTE_TO_SECTION: { prefix: string; key: keyof SectionSettings; titleBn: string }[] = [
  { prefix: "/aj-saradin", key: "menuAjSaradin", titleBn: "আজ সারাদিন" },
  { prefix: "/bajaar", key: "menuBajaar", titleBn: "কাঁচাবাজার ও নিত্যপণ্য" },
  { prefix: "/tcb-trucks", key: "menuBajaar", titleBn: "টিসিবি ট্রাক সেল" },
  { prefix: "/gold", key: "menuGold", titleBn: "স্বর্ণ ও রূপার বাজারদর" },
  { prefix: "/forex", key: "menuForex", titleBn: "ফরেক্স ও রেমিট্যান্স" },
  { prefix: "/metro", key: "tabTransit", titleBn: "মেট্রোরেল লাইভ ট্র্যাকিং" },
  { prefix: "/buses", key: "tabTransit", titleBn: "ঢাকা বাস রুট ডিরেক্টরি" },
  { prefix: "/trains", key: "tabTransit", titleBn: "আন্তঃনগর ট্রেন শিডিউল" },
  { prefix: "/launches", key: "tabTransit", titleBn: "সদরঘাট লঞ্চ শিডিউল" },
  { prefix: "/flights", key: "tabTransit", titleBn: "ফ্লাইট ও বিমানবন্দর" },
  { prefix: "/airports", key: "tabTransit", titleBn: "বিমানবন্দর গাইড" },
  { prefix: "/live-tracking", key: "menuLiveTracking", titleBn: "ঢাকা লাইভ ট্র্যাকিং" },
  { prefix: "/add-business", key: "menuAddBusiness", titleBn: "প্রতিষ্ঠান যুক্ত করুন" },
  { prefix: "/fuel-cng", key: "menuCivicHub", titleBn: "জ্বালানি, সিএনজি ও এলপিজি" },
  { prefix: "/hospitals", key: "menuEmergency", titleBn: "জরুরি হাসপাতাল ডিরেক্টরি" },
  { prefix: "/blood", key: "menuEmergency", titleBn: "রক্তদান ও ব্লাড ব্যাংক" },
  { prefix: "/ambulance", key: "menuEmergency", titleBn: "অ্যাম্বুলেন্স সেবা" },
  { prefix: "/holidays", key: "menuCivicHub", titleBn: "সরকারি ছুটির ক্যালেন্ডার" },
  { prefix: "/post-codes", key: "menuCivicHub", titleBn: "পোস্ট কোড ও ম্যাপ" },
  { prefix: "/weather-aqi", key: "menuCivicHub", titleBn: "আবহাওয়া ও AQI" },
  { prefix: "/health_info", key: "govModHealthVaccine", titleBn: "স্বাস্থ্য ও টিকা তথ্য" },
  { prefix: "/bppa-tenders", key: "govModPublicDemanded", titleBn: "সরকারি ই-জিপি দরপত্র (BPPA)" },
  { prefix: "/gov-services-nid", key: "govModNid", titleBn: "এনআইডি ও ভোটার সেবা" },
  { prefix: "/gov-services-passport", key: "govModPassport", titleBn: "ই-পাসপোর্ট ও ভিসা" },
  { prefix: "/gov-services-bdris", key: "govModBdris", titleBn: "জন্ম ও মৃত্যু নিবন্ধন" },
  { prefix: "/gov-services-brta", key: "govModBrta", titleBn: "বিআরটিএ ও ড্রাইভিং লাইসেন্স" },
  { prefix: "/gov-services-land_mutation", key: "govModLandMutation", titleBn: "ভূমি ও নামজারি সেবা" },
  { prefix: "/gov-services-tax_bills", key: "govModTaxBills", titleBn: "আয়কর ও ইউটিলিটি বিল" },
  { prefix: "/gov-services-gd_police", key: "govModGdPolice", titleBn: "পুলিশ ক্লিয়ারেন্স ও জিডি" },
  { prefix: "/gov-services-education", key: "govModEducation", titleBn: "শিক্ষা ও বোর্ড ফলাফল" },
  { prefix: "/gov-services-jobs", key: "govModJobs", titleBn: "সরকারি চাকরি ও সার্কুলার" },
  { prefix: "/gov-services-bmet", key: "govModBmet", titleBn: "বিএমইটি ও প্রবাসী সেবা" },
  { prefix: "/gov-services-health_vaccine", key: "govModHealthVaccine", titleBn: "স্বাস্থ্য ও টিকা সেবা" },
  { prefix: "/gov-services-prizebond", key: "govModPrizebond", titleBn: "প্রাইজবন্ড ড্র ও ফলাফল" },
  { prefix: "/gov-services-share_market", key: "govModShareMarket", titleBn: "শেয়ার বাজার (DSE/CSE)" },
  { prefix: "/gov-services-dncrp", key: "govModDncrp", titleBn: "ভোক্তা অধিকার অভিযোগ" },
  { prefix: "/gov-services-citizen_fees", key: "govModCitizenFees", titleBn: "নাগরিক সরকারি ফি" },
  { prefix: "/gov-services-public_demanded", key: "govModPublicDemanded", titleBn: "জনপ্রিয় সরকারি সেবা" },
  { prefix: "/gov-services-smart_tools", key: "govModSmartTools", titleBn: "স্মার্ট নাগরিক টুলস" },
  { prefix: "/gov-services", key: "menuGovServices", titleBn: "জাতীয় সরকারি সেবা হাব" },
];

function getOrCreateDeviceId(): { deviceId: string; hasStoredId: boolean } {
  if (typeof window === "undefined") {
    return { deviceId: "00:00:00:00:00:00", hasStoredId: false };
  }
  const KEY = "kd_device_id";
  const existing = window.localStorage.getItem(KEY);
  if (existing && /^[0-9A-F]{2}(:[0-9A-F]{2}){5}$/.test(existing)) {
    return { deviceId: existing, hasStoredId: true };
  }

  // Deterministic browser hardware/environment fingerprint formatted as MAC-style 6-octet ID
  const seedStr = [
    navigator.userAgent,
    navigator.language,
    navigator.hardwareConcurrency || "",
    screen.width + "x" + screen.height + "x" + screen.colorDepth,
    Intl.DateTimeFormat().resolvedOptions().timeZone || "",
  ].join("|");

  let hash = 2166136261;
  for (let i = 0; i < seedStr.length; i++) {
    hash ^= seedStr.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const bytes: string[] = [];
  for (let i = 0; i < 6; i++) {
    hash ^= i * 31 + 17;
    hash = Math.imul(hash, 16777619);
    const val = (hash >>> 24) & 0xff;
    bytes.push(val.toString(16).toUpperCase().padStart(2, "0"));
  }
  const macStyleId = bytes.join(":");
  try {
    window.localStorage.setItem(KEY, macStyleId);
  } catch {
    // ignore storage quota errors
  }
  return { deviceId: macStyleId, hasStoredId: false };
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
      if (!isSectionEnabled(rule.key)) {
        return rule;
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

  // 1. Track real page visit per unique deviceId
  useEffect(() => {
    if (typeof window === "undefined") return;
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

    fetch("/api/admin/telemetry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        deviceId,
        hasStoredId,
        path: pathname,
        isNewSession,
      }),
    }).catch(() => {});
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

  return null;
}
