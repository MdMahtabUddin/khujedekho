"use client";

import { useEffect, useRef } from "react";
import { Language } from "@/lib/i18n";

const BENGALI_CHAR_RE = /[\u0980-\u09FF]/;

const FAST_DICT: Record<string, string> = {
  "মেট্রোরেল MRT-6": "Metro Rail MRT-6",
  "বাস রুট ও ভাড়া": "Bus Routes & Fares",
  "আন্তঃনগর ট্রেন": "Intercity Trains",
  "লঞ্চ ও নৌপরিবহন": "Launch & Waterways",
  "দর্শনীয় স্থান": "Tourist Places",
  "জাতীয় হেল্পলাইন": "National Helpline",
  "সরকারি হাসপাতাল": "Public Hospitals",
  "আজকের কাঁচাবাজার": "Today's Kitchen Market",
  "স্বর্ণের দাম (BAJUS)": "Gold Price (BAJUS)",
  "মার্কেট ছুটির দিন": "Market Holidays",
  "সরকারি চাকরি": "Government Jobs",
  "শিক্ষা ও ভর্তি": "Education & Admission",
  "বিদ্যুৎ ও লোডশেডিং": "Electricity & Load-Shedding",
  "সরকারি ছুটির দিন": "Public Holidays",
  "নামাজের সময়সূচি": "Prayer Times",
  "মোবাইল অ্যাপ ইনস্টল": "Install Mobile App",
  "প্রতিষ্ঠান ডিরেক্টরি": "Business Directory",
  "প্রতিষ্ঠান যুক্ত করুন": "Add Business",
  "আমাদের সম্পর্কে": "About Us",
  "যোগাযোগ": "Contact",
  "হোমপেজে ফিরে যান": "Back to Homepage",
  "যাতায়াত ও ভ্রমণ": "Transit & Travel",
  "জরুরি ও বাজারদর": "Emergency & Markets",
  "সরকারি ও নাগরিক সেবা": "Govt & Civic Services",
  "স্মার্ট ট্রানজিট হাব": "Smart Transit Hub",
  "মেট্রোরেল, বাস, ট্রেন, লঞ্চ ও ফ্লাইট লাইভ শিডিউল": "Metro Rail, Bus, Train, Launch & Flight Live Schedule",
  "দেশের প্রধান ৫টি গণপরিবহন মাধ্যমের রিয়েল-টাইম সময়সূচি, রুট ও ভাড়া এক জায়গায়": "Real-time schedules, routes and fares of 5 major public transit modes in one place",
  "মেট্রোরেল": "Metro Rail",
  "বাস রুট": "Bus Routes",
  "ঢাকা লোকাল": "Dhaka Local",
  "বাংলাদেশ রেলওয়ে": "Bangladesh Railway",
  "লঞ্চ শিডিউল": "Launch Schedule",
  "সদরঘাট টার্মিনাল": "Sadarghat Terminal",
  "ফ্লাইট / প্লেন": "Flight / Plane",
  "বিমানবন্দর ও FIDS": "Airports & FIDS",
  "ঢাকা মেট্রোরেল (MRT Line-6)": "Dhaka Metro Rail (MRT Line-6)",
  "লাইভ স্টেশন রাডার": "Live Station Radar",
  "বন্ধু AI": "Bondhu AI",
  "লাইভ": "Live",
};

const BN_TO_EN_DIGITS: Record<string, string> = {
  "০": "0",
  "১": "1",
  "২": "2",
  "৩": "3",
  "৪": "4",
  "৫": "5",
  "৬": "6",
  "৭": "7",
  "৮": "8",
  "৯": "9",
};

function convertBnDigits(str: string): string {
  return str.replace(/[০-৯]/g, (d) => BN_TO_EN_DIGITS[d] || d);
}

export function AutoBnEnTranslator({ lang }: { lang: Language }) {
  const originalsRef = useRef<WeakMap<Text, string>>(new WeakMap());
  const trackedNodesRef = useRef<Set<Text>>(new Set());
  const cacheRef = useRef<Record<string, string>>({});
  const inFlightRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    try {
      const saved = localStorage.getItem("kd_bn_en_cache_v1");
      if (saved) cacheRef.current = JSON.parse(saved);
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;

    // Restore original Bangla text when switching back to "bn"
    if (lang === "bn") {
      trackedNodesRef.current.forEach((node) => {
        const orig = originalsRef.current.get(node);
        if (orig !== undefined && node.nodeValue !== orig) {
          node.nodeValue = orig;
        }
      });
      return;
    }

    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | null = null;

    const collectAndTranslate = async () => {
      if (cancelled) return;

      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      const pendingNodes: Array<{ node: Text; orig: string; trimmed: string }> = [];
      const toFetch = new Set<string>();

      let cur: Node | null = walker.nextNode();
      while (cur) {
        const textNode = cur as Text;
        const parentTag = textNode.parentElement?.tagName;
        if (
          parentTag &&
          parentTag !== "SCRIPT" &&
          parentTag !== "STYLE" &&
          parentTag !== "CODE" &&
          parentTag !== "PRE" &&
          parentTag !== "TEXTAREA" &&
          !textNode.parentElement?.closest("[data-no-translate]")
        ) {
          const val = textNode.nodeValue || "";
          if (BENGALI_CHAR_RE.test(val)) {
            if (!originalsRef.current.has(textNode)) {
              originalsRef.current.set(textNode, val);
              trackedNodesRef.current.add(textNode);
            }
            const orig = originalsRef.current.get(textNode) || val;
            const trimmed = orig.trim();

            if (FAST_DICT[trimmed]) {
              textNode.nodeValue = orig.replace(trimmed, FAST_DICT[trimmed]);
            } else if (cacheRef.current[trimmed]) {
              textNode.nodeValue = orig.replace(trimmed, cacheRef.current[trimmed]);
            } else if (/^[\u09E6-\u09EF\s.,:/+\-৳%()]+$/.test(trimmed)) {
              textNode.nodeValue = convertBnDigits(orig);
            } else if (trimmed.length > 0 && trimmed.length <= 400) {
              pendingNodes.push({ node: textNode, orig, trimmed });
              if (!inFlightRef.current.has(trimmed)) {
                toFetch.add(trimmed);
              }
            }
          }
        }
        cur = walker.nextNode();
      }

      if (toFetch.size > 0) {
        const batch = Array.from(toFetch).slice(0, 50);
        batch.forEach((t) => inFlightRef.current.add(t));
        try {
          const res = await fetch("/api/translate", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ texts: batch }),
          });
          if (res.ok && !cancelled) {
            const data = await res.json();
            const map: Record<string, string> = data?.translations || {};
            // Only cache strings that actually translated (no remaining Bengali characters)
            for (const [k, v] of Object.entries(map)) {
              if (typeof v === "string" && v.trim() && !BENGALI_CHAR_RE.test(v)) {
                cacheRef.current[k] = v;
              }
            }
            try {
              localStorage.setItem("kd_bn_en_cache_v1", JSON.stringify(cacheRef.current));
            } catch {
              // ignore quota
            }
            for (const item of pendingNodes) {
              const translated = cacheRef.current[item.trimmed];
              if (translated && item.node.isConnected) {
                item.node.nodeValue = item.orig.replace(item.trimmed, convertBnDigits(translated));
              }
            }
          }
        } catch {
          // ignore transient network errors
        } finally {
          batch.forEach((t) => inFlightRef.current.delete(t));
        }

        // Continue if more batches remain
        if (!cancelled && toFetch.size > 50) {
          timer = setTimeout(collectAndTranslate, 150);
        }
      }
    };

    collectAndTranslate();

    const observer = new MutationObserver(() => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(collectAndTranslate, 120);
    });
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
      observer.disconnect();
    };
  }, [lang]);

  return null;
}
