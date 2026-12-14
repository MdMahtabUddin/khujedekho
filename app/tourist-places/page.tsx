// app/tourist-places/page.tsx - ঘুরে দেখো • GhureDekho: clean tourist places directory
"use client";

import React, { useState, useMemo, useEffect, useRef, useCallback, useSyncExternalStore } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useLanguage } from "@/components/LanguageContext";
import { AnimatedBrandLink } from "@/components/AnimatedBrandLink";
import { GhureDekhoLogo } from "@/components/GhureDekhoLogo";
import { TouristCardIcon, TouristCardIconSprite, TouristCardIconName } from "@/components/TouristCardIcons";
import {
  BANGLADESH_TOURIST_PLACES,
  TOURIST_DIVISIONS,
  TOURIST_CATEGORIES,
  TouristPlace,
} from "@/lib/touristPlacesData";
import { TOURIST_PLACE_PHOTOS } from "@/lib/touristPhotosData";
import { TOURIST_TRAVEL_INFO, TravelMode } from "@/lib/touristTravelData";
import {
  ORIGIN_DISTRICTS,
  DEFAULT_ORIGIN,
  placeCoords,
  estimateTravel,
  possessiveBn,
  TravelEstimate,
} from "@/lib/touristOrigin";

// Leaflet map loads only when the visitor opens map view.
const TouristPlacesMap = dynamic(() => import("@/components/TouristPlacesMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[62vh] min-h-[380px] w-full flex-col items-center justify-center gap-3 rounded-[1.75rem] border border-zinc-200/80 bg-orange-50/60 text-orange-700 dark:border-zinc-800 dark:bg-orange-950/20 dark:text-orange-300">
      <MapPin className="h-8 w-8 animate-bounce" />
      <p className="text-sm font-black">ম্যাপ লোড হচ্ছে…</p>
    </div>
  ),
});
import {
  Compass,
  MapPin,
  Clock,
  PhoneCall,
  Search,
  ArrowLeft,
  Calendar,
  Sparkles,
  Ticket,
  Navigation,
  ChevronDown,
  Car,
  Palmtree,
  Mountain,
  Waves,
  Landmark,
  Leaf,
  Check,
  LayoutGrid,
  List,
  ShieldAlert,
  X,
  Heart,
  RotateCcw,
  Bus,
  TrainFront,
  Ship,
  Plane,
  Route,
  Timer,
  HelpCircle,
  Shuffle,
  Link2,
  CalendarCheck,
  ClipboardList,
  Scale,
  Printer,
  ArrowUp,
  ArrowDown,
  Maximize2,
  Trash,
  Map as MapIcon,
  LocateFixed,
} from "lucide-react";

/* Hero button styling — mirrors Kagojpotro's primaryBtnCls/secondaryBtnCls
   with the GhureDekho orange accent in place of emerald. */
const heroPrimaryBtnCls =
  "inline-flex items-center justify-center gap-2 rounded-full bg-orange-600 px-6 py-3 text-sm font-black text-white shadow-lg shadow-orange-600/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-700 hover:shadow-xl hover:shadow-orange-600/25 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-500/40 active:translate-y-0";
const heroSecondaryBtnCls =
  "inline-flex items-center justify-center gap-2 rounded-full border border-zinc-200 bg-white/90 px-6 py-3 text-sm font-black text-zinc-700 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-orange-200 hover:bg-orange-50 hover:text-orange-700 hover:shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-500/25 dark:border-zinc-700 dark:bg-zinc-900/80 dark:text-zinc-200 dark:hover:border-orange-900 dark:hover:bg-orange-950/30 dark:hover:text-orange-300";

const PAGE_SIZE = 24;
const FAVORITES_KEY = "khujedekho_tourist_favorites";
const PLAN_KEY = "khujedekho_tourist_plan";
const RECENT_KEY = "khujedekho_tourist_recent";
const RECENT_LIMIT = 8;
const ORIGIN_KEY = "khujedekho_tourist_origin";

/** Parse a stored JSON id list, keeping only ids that still exist. */
function parseStoredIds(raw: string): string[] {
  try {
    const list = JSON.parse(raw);
    if (!Array.isArray(list)) return [];
    return list.filter(
      (x): x is string =>
        typeof x === "string" && BANGLADESH_TOURIST_PLACES.some((place) => place.id === x)
    );
  } catch {
    return [];
  }
}

/** Bengali numerals for counts (e.g. 100 -> ১০০). */
const bnNum = (n: number) => n.toLocaleString("bn-BD");

/** Approximate hours as Bangla text, e.g. 0.75 -> "৪৫ মিনিট", 12.5 -> "১২.৫ ঘণ্টা". */
function formatHoursBn(hours: number): string {
  if (hours < 1) return `${bnNum(Math.round(hours * 60))} মিনিট`;
  const rounded = Math.round(hours * 10) / 10;
  return `${bnNum(rounded)} ঘণ্টা`;
}

/** Map a place's categoryBn text to one of the TOURIST_CATEGORIES ids. */
function categoryKeyOf(place: TouristPlace): string {
  const c = place.categoryBn;
  if (c.includes("অবসর") || c.includes("পার্ক") || c.includes("নদীতীর")) return "leisure";
  if (c.includes("পাহাড়") || c.includes("পাহাড়")) return "nature";
  if (c.includes("সমুদ্র") || c.includes("দ্বীপ")) return "beach";
  if (c.includes("হাওর") || c.includes("জলপ্রপাত")) return "water";
  if (c.includes("ঐতিহাসিক") || c.includes("দুর্গ")) return "heritage";
  if (c.includes("চা বাগান") || c.includes("প্রকৃতি")) return "tea";
  if (c.includes("মাজার") || c.includes("তীর্থ") || c.includes("ধর্ম")) return "spiritual";
  return "all";
}

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  leisure: Palmtree,
  nature: Mountain,
  beach: Waves,
  water: Compass,
  heritage: Landmark,
  tea: Leaf,
  spiritual: Sparkles,
};

// Sprite names for the same category icons, used inside repeated cards
// so their path data is not duplicated in the HTML for every place.
const CATEGORY_ICON_NAMES: Record<string, TouristCardIconName> = {
  leisure: "palmtree",
  nature: "mountain",
  beach: "waves",
  water: "compass",
  heritage: "landmark",
  tea: "leaf",
  spiritual: "sparkles",
};

const TRAVEL_MODE_META: Record<
  TravelMode,
  { label: string; icon: React.ComponentType<{ className?: string }> }
> = {
  bus: { label: "বাস", icon: Bus },
  train: { label: "ট্রেন", icon: TrainFront },
  launch: { label: "লঞ্চ / জাহাজ", icon: Ship },
  flight: { label: "ফ্লাইট", icon: Plane },
  local: { label: "স্থানীয় যান", icon: Car },
};

/** Short duration chip text for cards (full text lives in the modal). */
function shortDuration(place: TouristPlace): string | null {
  const info = TOURIST_TRAVEL_INFO[place.id];
  if (!info) return null;
  if (place.districtBn === "ঢাকা") return "ঢাকার ভেতরেই";
  const m = info.durationBn.match(/আনুমানিক ([^,;+]+)/);
  return m ? `ঢাকা থেকে ${m[1].trim()}` : null;
}

/** Bengali digits -> Latin digits, for parsing duration text. */
const bnDigitsToEn = (text: string) =>
  text.replace(/[০-৯]/g, (d) => String("০১২৩৪৫৬৭৮৯".indexOf(d)));

/** Hours from one duration segment like "৯–১১ ঘণ্টা" or "৪৫ মিনিট–১ ঘণ্টা". */
function segmentHours(segment: string): number | null {
  let m = segment.match(/(\d+(?:\.\d+)?)\s*মিনিট\s*[–-]\s*(\d+(?:\.\d+)?)\s*ঘণ্টা/);
  if (m) return (parseFloat(m[1]) / 60 + parseFloat(m[2])) / 2;
  m = segment.match(/(\d+(?:\.\d+)?)\s*[–-]\s*(\d+(?:\.\d+)?)\s*(ঘণ্টা|মিনিট)/);
  if (m) {
    const mid = (parseFloat(m[1]) + parseFloat(m[2])) / 2;
    return m[3] === "মিনিট" ? mid / 60 : mid;
  }
  m = segment.match(/(\d+(?:\.\d+)?)\s*(ঘণ্টা|মিনিট)/);
  if (m) return m[2] === "মিনিট" ? parseFloat(m[1]) / 60 : parseFloat(m[1]);
  return null;
}

/**
 * Approximate one-way hours from Dhaka, parsed from the existing
 * durationBn text (first/primary mode per leg; "রাতভর" launch = ~12h).
 * Used only for sorting and the near-Dhaka filter — the modal still
 * shows the full honest duration text.
 */
function travelHours(place: TouristPlace): number | null {
  const info = TOURIST_TRAVEL_INFO[place.id];
  if (!info) return null;
  if (info.durationBn.includes("ঢাকার ভেতরেই")) return 0.75;
  let total = 0;
  let found = false;
  for (const segment of bnDigitsToEn(info.durationBn).split("+")) {
    if (segment.includes("রাতভর") && !/\d/.test(segment.split("রাতভর")[0])) {
      total += 12;
      found = true;
      continue;
    }
    const hours = segmentHours(segment);
    if (hours !== null) {
      total += hours;
      found = true;
    }
  }
  return found ? total : null;
}

const MONTH_NAMES_BN = [
  "জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন",
  "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর",
];

/**
 * Months (0-11) a place's existing bestTimeToVisitBn covers, or "all"
 * for year-round. Returns null when the text only names a time of day —
 * those places are honestly excluded from the "best this month" filter.
 */
function bestSeasonMonths(bestTimeBn: string): number[] | "all" | null {
  const text = bestTimeBn.replace(/য়/g, "য়");
  if (/সারাবছর|সারা বছর/.test(text)) return "all";
  const monthAlt = MONTH_NAMES_BN.join("|");
  const range = text.match(new RegExp(`(${monthAlt}) থেকে (${monthAlt})`));
  if (range) {
    const from = MONTH_NAMES_BN.indexOf(range[1]);
    const to = MONTH_NAMES_BN.indexOf(range[2]);
    const months: number[] = [];
    let i = from;
    for (;;) {
      months.push(i);
      if (i === to) break;
      i = (i + 1) % 12;
    }
    return months;
  }
  const named = MONTH_NAMES_BN.map((name, i) =>
    name === "মে"
      ? /(^|[\s(])মে([\s),]|$)/.test(text)
        ? i
        : null
      : text.includes(name)
        ? i
        : null
  ).filter((i): i is number => i !== null);
  if (named.length > 0) return named;
  const seasons: [RegExp, number[]][] = [
    [/শীত/, [10, 11, 0, 1]],
    [/বর্ষা/, [5, 6, 7, 8]],
    [/বসন্ত/, [1, 2]],
    [/শরৎ/, [8, 9]],
    [/গ্রীষ্ম/, [2, 3, 4]],
    [/হেমন্ত/, [9, 10]],
  ];
  const months = new Set<number>();
  seasons.forEach(([pattern, list]) => {
    if (pattern.test(text)) list.forEach((m) => months.add(m));
  });
  return months.size > 0 ? [...months] : null;
}

export default function TouristPlacesPage() {
  const { lang } = useLanguage();
  const [selectedDivision, setSelectedDivision] = useState<string>("all");
  const [selectedDistrict, setSelectedDistrict] = useState<string>("all");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [search, setSearch] = useState<string>("");
  const [sortBy, setSortBy] = useState<"featured" | "name" | "division" | "nearest">("featured");
  const [nearOrigin, setNearDhaka] = useState(false);
  const [bestThisMonth, setBestThisMonth] = useState(false);
  // Current month via useSyncExternalStore: null on the server so SSR
  // markup never mismatches, real month after hydration.
  const currentMonth = useSyncExternalStore<number | null>(
    () => () => {},
    () => new Date().getMonth(),
    () => null
  );
  // A favorites list shared via ?list=id,id,... link.
  const [sharedList, setSharedList] = useState<string[] | null>(null);
  const [listLinkCopied, setListLinkCopied] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "list" | "map">("grid");
  // Origin: where the visitor travels FROM (district, or device location).
  const [originDistrict, setOriginDistrict] = useState<string>(DEFAULT_ORIGIN);
  const [geoOrigin, setGeoOrigin] = useState<{ lat: number; lng: number } | null>(null);
  const [geoStatus, setGeoStatus] = useState<"idle" | "loading" | "error">("idle");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [detailId, setDetailId] = useState<string | null>(null);
  const [favoritesOverride, setFavoritesOverride] = useState<string[] | null>(null);
  // Favorites live only in this device's localStorage; read them via
  // useSyncExternalStore so SSR markup stays stable (empty on the server).
  const storedFavorites = useSyncExternalStore(
    () => () => {},
    () => {
      try {
        return localStorage.getItem(FAVORITES_KEY) ?? "[]";
      } catch {
        return "[]";
      }
    },
    () => "[]"
  );
  const favorites = useMemo<string[]>(() => {
    if (favoritesOverride) return favoritesOverride;
    try {
      const list = JSON.parse(storedFavorites);
      return Array.isArray(list) ? list.filter((x) => typeof x === "string") : [];
    } catch {
      return [];
    }
  }, [favoritesOverride, storedFavorites]);
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  // Trip plan + recently viewed: same localStorage pattern as favorites
  // (empty on the server via useSyncExternalStore, real list after hydration).
  const [planOverride, setPlanOverride] = useState<string[] | null>(null);
  const storedPlan = useSyncExternalStore(
    () => () => {},
    () => {
      try {
        return localStorage.getItem(PLAN_KEY) ?? "[]";
      } catch {
        return "[]";
      }
    },
    () => "[]"
  );
  const planIds = useMemo<string[]>(
    () => planOverride ?? parseStoredIds(storedPlan),
    [planOverride, storedPlan]
  );
  const [recentOverride, setRecentOverride] = useState<string[] | null>(null);
  const storedRecent = useSyncExternalStore(
    () => () => {},
    () => {
      try {
        return localStorage.getItem(RECENT_KEY) ?? "[]";
      } catch {
        return "[]";
      }
    },
    () => "[]"
  );
  const recentIds = useMemo<string[]>(
    () => recentOverride ?? parseStoredIds(storedRecent),
    [recentOverride, storedRecent]
  );
  const [plannerOpen, setPlannerOpen] = useState(false);
  const [planLinkCopied, setPlanLinkCopied] = useState(false);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);
  const [lightboxId, setLightboxId] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const hydratedRef = useRef(false);

  const toggleFavorite = (id: string) => {
    const next = favorites.includes(id)
      ? favorites.filter((x) => x !== id)
      : [...favorites, id];
    setFavoritesOverride(next);
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
    } catch {
      // storage unavailable — favorites simply stay off
    }
  };

  const persistPlan = (next: string[]) => {
    setPlanOverride(next);
    try {
      localStorage.setItem(PLAN_KEY, JSON.stringify(next));
    } catch {
      // storage unavailable — plan simply stays on screen
    }
  };

  const togglePlan = (id: string) => {
    persistPlan(
      planIds.includes(id) ? planIds.filter((x) => x !== id) : [...planIds, id]
    );
  };

  // Reorder within the place's own division group (the planner lists
  // places grouped by division, so up/down swaps with the nearest
  // same-division neighbour in the plan order).
  const movePlanItem = (id: string, direction: -1 | 1) => {
    const place = BANGLADESH_TOURIST_PLACES.find((x) => x.id === id);
    if (!place) return;
    const index = planIds.indexOf(id);
    let swapIndex = -1;
    for (
      let i = index + direction;
      i >= 0 && i < planIds.length;
      i += direction
    ) {
      const other = BANGLADESH_TOURIST_PLACES.find((x) => x.id === planIds[i]);
      if (other && other.divisionId === place.divisionId) {
        swapIndex = i;
        break;
      }
    }
    if (swapIndex === -1) return;
    const next = [...planIds];
    [next[index], next[swapIndex]] = [next[swapIndex], next[index]];
    persistPlan(next);
  };

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      // At most two places: a third pick replaces the oldest one.
      return prev.length >= 2 ? [prev[1], id] : [...prev, id];
    });
  };

  // Open a place's detail modal and remember it under "recently viewed".
  const openDetail = (id: string) => {
    setDetailId(id);
    const next = [id, ...recentIds.filter((x) => x !== id)].slice(0, RECENT_LIMIT);
    setRecentOverride(next);
    try {
      localStorage.setItem(RECENT_KEY, JSON.stringify(next));
    } catch {
      // storage unavailable — recently viewed simply stays off
    }
  };

  const origin = useMemo(() => {
    if (geoOrigin) {
      return { lat: geoOrigin.lat, lng: geoOrigin.lng, label: "আমার অবস্থান", isDhaka: false, isGeo: true };
    }
    const district =
      ORIGIN_DISTRICTS.find((d) => d.districtBn === originDistrict) ??
      ORIGIN_DISTRICTS.find((d) => d.districtBn === DEFAULT_ORIGIN)!;
    return {
      lat: district.lat,
      lng: district.lng,
      label: district.districtBn,
      isDhaka: district.districtBn === DEFAULT_ORIGIN,
      isGeo: false,
    };
  }, [originDistrict, geoOrigin]);

  // Honest rough estimates from the chosen origin to every place.
  const estimates = useMemo(() => {
    const map = new Map<string, TravelEstimate>();
    BANGLADESH_TOURIST_PLACES.forEach((place) => {
      const coords = placeCoords(place);
      if (coords) map.set(place.id, estimateTravel(origin, coords));
    });
    return map;
  }, [origin]);

  /** One-way hours from the chosen origin (curated text for Dhaka). */
  const hoursFromOrigin = useCallback(
    (place: TouristPlace): number | null =>
      origin.isDhaka ? travelHours(place) : estimates.get(place.id)?.hours ?? null,
    [origin, estimates]
  );

  /** Card chip: curated Dhaka text, or origin estimate with distance. */
  const chipFor = (place: TouristPlace): string | null => {
    if (origin.isDhaka) return shortDuration(place);
    const est = estimates.get(place.id);
    if (!est) return null;
    return `${origin.label} থেকে প্রায় ${formatHoursBn(est.hours)} · ${bnNum(Math.round(est.roadKm))} কিমি`;
  };

  const chooseOriginDistrict = (districtBn: string) => {
    setOriginDistrict(districtBn);
    setGeoOrigin(null);
    setGeoStatus("idle");
    try {
      localStorage.setItem(ORIGIN_KEY, districtBn);
    } catch {
      // storage unavailable — choice simply lasts this visit
    }
  };

  const useMyLocation = () => {
    if (!("geolocation" in navigator)) {
      setGeoStatus("error");
      return;
    }
    setGeoStatus("loading");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setGeoOrigin({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setGeoStatus("idle");
      },
      () => setGeoStatus("error"),
      { timeout: 10000, maximumAge: 300000 }
    );
  };

  // Sync with URL query parameters or #hash category on mount and hash change
  useEffect(() => {
    if (typeof window === "undefined") return;
    const applyFromLocation = () => {
      const params = new URLSearchParams(window.location.search);
      const hashCat = window.location.hash.replace(/^#/, "").trim();
      const cat = params.get("category") || hashCat;
      const div = params.get("division");
      const dist = params.get("district");
      const q = params.get("q");
      const fromParam = params.get("from");
      const fromDistrict = fromParam
        ? ORIGIN_DISTRICTS.find(
            (d) => d.nameEn.toLowerCase() === fromParam.toLowerCase() || d.districtBn === fromParam
          )
        : undefined;
      if (fromDistrict) {
        setOriginDistrict(fromDistrict.districtBn);
      } else {
        try {
          const saved = localStorage.getItem(ORIGIN_KEY);
          if (saved && ORIGIN_DISTRICTS.some((d) => d.districtBn === saved)) {
            setOriginDistrict(saved);
          }
        } catch {
          // storage unavailable — default Dhaka origin stays
        }
      }
      if (cat && TOURIST_CATEGORIES.some((c) => c.id === cat)) {
        setSelectedCategory(cat);
      }
      if (div && TOURIST_DIVISIONS.some((d) => d.id === div)) setSelectedDivision(div);
      if (dist) setSelectedDistrict(dist);
      if (q) setSearch(q);
      const listParam = params.get("list");
      if (listParam) {
        const ids = listParam
          .split(",")
          .filter((id) => BANGLADESH_TOURIST_PLACES.some((p) => p.id === id));
        if (ids.length > 0) setSharedList(ids);
      }
      const planParam = params.get("plan");
      if (planParam) {
        const ids = planParam
          .split(",")
          .filter((id) => BANGLADESH_TOURIST_PLACES.some((p) => p.id === id));
        if (ids.length > 0) {
          // Shared plan opens in the planner; it only replaces the saved
          // plan on this device if the visitor then edits it.
          setPlanOverride([...new Set(ids)]);
          setPlannerOpen(true);
        }
      }
      const placeId = params.get("place");
      if (placeId && BANGLADESH_TOURIST_PLACES.some((p) => p.id === placeId)) {
        setDetailId(placeId);
      }
      hydratedRef.current = true;
    };
    applyFromLocation();
    window.addEventListener("hashchange", applyFromLocation);
    return () => window.removeEventListener("hashchange", applyFromLocation);
  }, []);

  // Reflect active filters in the URL (shareable links), without reloads.
  useEffect(() => {
    if (!hydratedRef.current || typeof window === "undefined") return;
    const params = new URLSearchParams();
    if (selectedDivision !== "all") params.set("division", selectedDivision);
    if (selectedDistrict !== "all") params.set("district", selectedDistrict);
    if (selectedCategory !== "all") params.set("category", selectedCategory);
    if (search.trim()) params.set("q", search.trim());
    if (sharedList && sharedList.length > 0) params.set("list", sharedList.join(","));
    if (!origin.isDhaka && !origin.isGeo) {
      const district = ORIGIN_DISTRICTS.find((d) => d.districtBn === origin.label);
      if (district) params.set("from", district.nameEn);
    }
    const qs = params.toString();
    const url = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
    window.history.replaceState(null, "", url);
  }, [selectedDivision, selectedDistrict, selectedCategory, search, sharedList, origin]);

  // Reset pagination whenever the result set changes (adjust-state-on-render
  // pattern, avoids an effect).
  const filterSignature = [selectedDivision, selectedDistrict, selectedCategory, search, sortBy, onlyFavorites, nearOrigin, bestThisMonth, origin.label, sharedList?.join(",") ?? ""].join("|");
  const [prevFilterSignature, setPrevFilterSignature] = useState(filterSignature);
  if (filterSignature !== prevFilterSignature) {
    setPrevFilterSignature(filterSignature);
    setVisibleCount(PAGE_SIZE);
  }

  // Esc closes the topmost overlay (lightbox > compare > planner > detail);
  // lock body scroll while any of them is open.
  useEffect(() => {
    if (!detailId && !plannerOpen && !compareOpen && !lightboxId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (lightboxId) setLightboxId(null);
      else if (compareOpen) setCompareOpen(false);
      else if (plannerOpen) setPlannerOpen(false);
      else setDetailId(null);
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [detailId, plannerOpen, compareOpen, lightboxId]);


  // Available districts based on selectedDivision
  const availableDistricts = useMemo(() => {
    const set = new Set<string>();
    BANGLADESH_TOURIST_PLACES.forEach((p) => {
      if (selectedDivision === "all" || p.divisionId === selectedDivision) {
        set.add(p.districtBn);
      }
    });
    return Array.from(set).sort((a, b) => a.localeCompare(b, "bn"));
  }, [selectedDivision]);

  const districtCounts = useMemo<Record<string, number>>(() => {
    const counts: Record<string, number> = {};
    BANGLADESH_TOURIST_PLACES.forEach((p) => {
      counts[p.districtBn] = (counts[p.districtBn] ?? 0) + 1;
    });
    return counts;
  }, []);

  // Filtered tourist places
  const filteredPlaces = useMemo(() => {
    return BANGLADESH_TOURIST_PLACES.filter((p) => {
      if (onlyFavorites && !favorites.includes(p.id)) return false;
      if (sharedList && !sharedList.includes(p.id)) return false;
      if (nearOrigin) {
        const hours = hoursFromOrigin(p);
        if (hours === null || hours > 2.5) return false;
      }
      if (bestThisMonth && currentMonth !== null) {
        const months = bestSeasonMonths(p.bestTimeToVisitBn);
        if (months !== "all" && !(months?.includes(currentMonth) ?? false)) return false;
      }
      if (selectedDivision !== "all" && p.divisionId !== selectedDivision) return false;
      if (selectedDistrict !== "all" && p.districtBn !== selectedDistrict) return false;
      if (selectedCategory !== "all" && categoryKeyOf(p) !== selectedCategory) return false;
      if (search.trim()) {
        const q = search.toLowerCase().trim();
        const matches =
          p.nameBn.toLowerCase().includes(q) ||
          p.nameEn.toLowerCase().includes(q) ||
          p.districtBn.toLowerCase().includes(q) ||
          p.districtEn.toLowerCase().includes(q) ||
          p.famousForBn.toLowerCase().includes(q) ||
          p.specialtyBn.toLowerCase().includes(q) ||
          p.divisionBn.toLowerCase().includes(q);
        if (!matches) return false;
      }
      return true;
    });
  }, [selectedDivision, selectedDistrict, selectedCategory, search, onlyFavorites, favorites, sharedList, nearOrigin, bestThisMonth, currentMonth, hoursFromOrigin]);

  // Sorted list
  const sortedPlaces = useMemo(() => {
    const list = [...filteredPlaces];
    if (sortBy === "name") {
      return list.sort((a, b) => a.nameBn.localeCompare(b.nameBn, "bn"));
    }
    if (sortBy === "nearest") {
      return list.sort(
        (a, b) =>
          (hoursFromOrigin(a) ?? Number.POSITIVE_INFINITY) -
            (hoursFromOrigin(b) ?? Number.POSITIVE_INFINITY) ||
          a.nameBn.localeCompare(b.nameBn, "bn")
      );
    }
    if (sortBy === "division") {
      return list.sort(
        (a, b) =>
          a.divisionBn.localeCompare(b.divisionBn, "bn") ||
          a.nameBn.localeCompare(b.nameBn, "bn")
      );
    }
    return list;
  }, [filteredPlaces, sortBy, hoursFromOrigin]);

  const visiblePlaces = sortedPlaces.slice(0, visibleCount);

  // Division + category counts (real counts from the data)
  const divisionCounts = useMemo<Record<string, number>>(() => {
    const counts: Record<string, number> = { all: BANGLADESH_TOURIST_PLACES.length };
    TOURIST_DIVISIONS.forEach((d) => {
      if (d.id !== "all") {
        counts[d.id] = BANGLADESH_TOURIST_PLACES.filter((p) => p.divisionId === d.id).length;
      }
    });
    return counts;
  }, []);

  const categoryCounts = useMemo<Record<string, number>>(() => {
    const counts: Record<string, number> = { all: BANGLADESH_TOURIST_PLACES.length };
    BANGLADESH_TOURIST_PLACES.forEach((p) => {
      const key = categoryKeyOf(p);
      counts[key] = (counts[key] ?? 0) + 1;
    });
    return counts;
  }, []);

  const nearOriginCount = useMemo(
    () =>
      BANGLADESH_TOURIST_PLACES.filter((p) => {
        const hours = hoursFromOrigin(p);
        return hours !== null && hours <= 2.5;
      }).length,
    [hoursFromOrigin]
  );

  const bestThisMonthCount = useMemo(() => {
    if (currentMonth === null) return null;
    return BANGLADESH_TOURIST_PLACES.filter((p) => {
      const months = bestSeasonMonths(p.bestTimeToVisitBn);
      return months === "all" || (months?.includes(currentMonth) ?? false);
    }).length;
  }, [currentMonth]);

  // "আজ কোথায় যাবেন?" — open a random place (from current filters if any).
  const openRandomPlace = () => {
    const pool = filteredPlaces.length > 0 ? filteredPlaces : BANGLADESH_TOURIST_PLACES;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    if (pick) openDetail(pick.id);
  };

  // Share the favorites list as a ?list= link anyone can open.
  const shareFavoritesList = () => {
    const url = `${window.location.origin}${window.location.pathname}?list=${favorites.join(",")}`;
    if (navigator.share) {
      navigator
        .share({ title: "আমার পছন্দের দর্শনীয় স্থান", text: "ঘুরে দেখো • GhureDekho — আমার পছন্দের তালিকা", url })
        .catch(() => {});
    } else {
      navigator.clipboard.writeText(url);
      setListLinkCopied(true);
      setTimeout(() => setListLinkCopied(false), 2500);
    }
  };

  const mergeSharedListIntoFavorites = () => {
    if (!sharedList) return;
    const next = [...favorites];
    sharedList.forEach((id) => {
      if (!next.includes(id)) next.push(id);
    });
    setFavoritesOverride(next);
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
    } catch {
      // storage unavailable — list simply stays on screen
    }
  };

  const hasActiveFilters =
    selectedDivision !== "all" ||
    selectedDistrict !== "all" ||
    selectedCategory !== "all" ||
    search.trim() !== "" ||
    onlyFavorites ||
    nearOrigin ||
    bestThisMonth ||
    sharedList !== null;

  const resetFilters = () => {
    setSelectedDivision("all");
    setSelectedDistrict("all");
    setSelectedCategory("all");
    setSearch("");
    setOnlyFavorites(false);
    setNearDhaka(false);
    setBestThisMonth(false);
    setSharedList(null);
  };

  const detailPlace = detailId
    ? BANGLADESH_TOURIST_PLACES.find((p) => p.id === detailId) ?? null
    : null;

  // Nearby places: same district first, then same division (real data only).
  const nearbyPlaces = useMemo(() => {
    if (!detailPlace) return [];
    const sameDistrict = BANGLADESH_TOURIST_PLACES.filter(
      (p) => p.id !== detailPlace.id && p.districtBn === detailPlace.districtBn
    );
    const sameDivision = BANGLADESH_TOURIST_PLACES.filter(
      (p) =>
        p.id !== detailPlace.id &&
        p.districtBn !== detailPlace.districtBn &&
        p.divisionId === detailPlace.divisionId
    );
    return [...sameDistrict, ...sameDivision].slice(0, 4);
  }, [detailPlace]);

  // Trip plan places in plan order, grouped by division for display.
  const planPlaces = useMemo(
    () =>
      planIds
        .map((id) => BANGLADESH_TOURIST_PLACES.find((place) => place.id === id))
        .filter((place): place is TouristPlace => Boolean(place)),
    [planIds]
  );
  const planGroups = useMemo(() => {
    const groups: { divisionBn: string; places: TouristPlace[] }[] = [];
    planPlaces.forEach((place) => {
      const group = groups.find((g) => g.divisionBn === place.divisionBn);
      if (group) group.places.push(place);
      else groups.push({ divisionBn: place.divisionBn, places: [place] });
    });
    return groups;
  }, [planPlaces]);
  // Sum of the parsed one-way Dhaka-to-place hours. This is an honest
  // rough total only — it is NOT inter-place routing time.
  const planTravel = useMemo(() => {
    let total = 0;
    let unknown = 0;
    planPlaces.forEach((place) => {
      const hours = hoursFromOrigin(place);
      if (hours === null) unknown += 1;
      else total += hours;
    });
    return { total, unknown };
  }, [planPlaces, hoursFromOrigin]);
  const favoritesNotInPlan = favorites.filter((id) => !planIds.includes(id));

  const comparePlaces = useMemo(
    () =>
      compareIds
        .map((id) => BANGLADESH_TOURIST_PLACES.find((place) => place.id === id))
        .filter((place): place is TouristPlace => Boolean(place)),
    [compareIds]
  );
  const recentPlaces = useMemo(
    () =>
      recentIds
        .map((id) => BANGLADESH_TOURIST_PLACES.find((place) => place.id === id))
        .filter((place): place is TouristPlace => Boolean(place)),
    [recentIds]
  );
  const lightboxPlace = lightboxId
    ? BANGLADESH_TOURIST_PLACES.find((place) => place.id === lightboxId) ?? null
    : null;

  const addFavoritesToPlan = () => {
    if (favoritesNotInPlan.length > 0) {
      persistPlan([...planIds, ...favoritesNotInPlan]);
    }
  };

  // Share the trip plan as a ?plan= link anyone can open.
  const sharePlan = () => {
    const url = `${window.location.origin}${window.location.pathname}?plan=${planIds.join(",")}`;
    if (navigator.share) {
      navigator
        .share({ title: "আমার ভ্রমণ পরিকল্পনা", text: "ঘুরে দেখো • GhureDekho — আমার ভ্রমণ পরিকল্পনা", url })
        .catch(() => {});
    } else {
      navigator.clipboard.writeText(url);
      setPlanLinkCopied(true);
      setTimeout(() => setPlanLinkCopied(false), 2500);
    }
  };

  const clearRecent = () => {
    setRecentOverride([]);
    try {
      localStorage.removeItem(RECENT_KEY);
    } catch {
      // storage unavailable — strip simply hides for this visit
    }
  };

  // Share handler
  const handleShare = (place: TouristPlace) => {
    const url = `${window.location.origin}${window.location.pathname}?place=${encodeURIComponent(place.id)}`;
    if (navigator.share) {
      navigator
        .share({
          title: place.nameBn,
          text: `${place.nameBn} (${place.districtBn}, ${place.divisionBn}) — ঘুরে দেখো • GhureDekho`,
          url,
        })
        .catch(() => {});
    } else {
      navigator.clipboard.writeText(`${place.nameBn} - ${url}`);
      setCopiedId(place.id);
      setTimeout(() => setCopiedId(null), 2500);
    }
  };

  // Structured Data (JSON-LD) for Search Engine Top Ranking
  const jsonLdData = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "বাংলাদেশের সেরা দর্শনীয় স্থান ও পর্যটন আকর্ষণ তালিকা",
    description: "ঢাকা, চট্টগ্রাম ও সিলেট বিভাগের জনপ্রিয় দর্শনীয় স্থান, সময়সূচি, টিকেট ফি ও জরুরি গাইড।",
    itemListElement: BANGLADESH_TOURIST_PLACES.slice(0, 20).map((place, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "TouristAttraction",
        name: place.nameBn,
        alternateName: place.nameEn,
        description: place.famousForBn,
        address: {
          "@type": "PostalAddress",
          addressLocality: place.districtBn,
          addressRegion: place.divisionBn,
          addressCountry: "BD",
        },
        telephone: place.emergencyPhone,
      },
    })),
  };

  const faqData = [
    {
      q: "সাজেক ভ্যালি যাওয়ার নিয়ম ও সেনাবাহিনীর এসকর্ট সময়সূচি কি?",
      a: "খাগড়াছড়ি দীঘিনালা থেকে বাংলাদেশ সেনাবাহিনীর বিশেষ নিরাপত্তা এসকর্ট নিয়ে সাজেক ভ্যালিতে পৌঁছাতে হয়। এসকর্ট প্রতিদিন সকাল ১০:০০ এবং বিকাল ৩:০০ টায় ছাড়ে। নিজস্ব বা চান্দের গাড়ি নিয়ে নির্দিষ্ট সময়ের আগে দীঘিনালা এসকর্ট পয়েন্টে উপস্থিত থাকা বাধ্যতামূলক।",
    },
    {
      q: "রাতারগুল সোয়াম্প ফরেস্ট ভ্রমণের সেরা সময় কখন?",
      a: "রাতারগুল মিঠাপানির জলাবনে ভ্রমণের সেরা সময় জুলাই থেকে অক্টোবর (বর্ষা ও শরৎকাল)। বর্ষাকালে হিজল ও করচ গাছগুলো সম্পূর্ণ জলে নিমজ্জিত হয়ে আসল বনরূপ ধারণ করে এবং ডিঙ্গি নৌকায় ভেতরে ঘুরে বেড়ানো যায়।",
    },
    {
      q: "লালবাগ কেল্লা কবে কবে বন্ধ থাকে এবং টিকেট ফি কত?",
      a: "লালবাগ কেল্লা প্রতি রবিবার পূর্ণদিবস এবং প্রতি সোমবার দুপুর ২:০০ টা পর্যন্ত সাপ্তাহিক বন্ধ থাকে। সাধারণ দিনগুলোতে সকাল ১০:০০ থেকে বিকাল ৫:০০/৬:০০ টা পর্যন্ত খোলা থাকে। বাংলাদেশি নাগরিকদের প্রবেশ ফি ২০ টাকা, সার্ক পর্যটকদের ১০০ টাকা এবং বিদেশি নাগরিকদের ২০০ টাকা।",
    },
    {
      q: "টাঙ্গুয়ার হাওরে হাউসবোট ভাড়ার আনুমানিক খরচ ও বুকিং নিয়ম কি?",
      a: "সুনামগঞ্জের তাহিরপুর থেকে টাঙ্গুয়ার হাওরে ২ দিন ১ রাতের হাউসবোট প্যাকেজে জনপ্রতি ৬,০০০ থেকে ১০,০০০ টাকা খরচ হয়, যার মধ্যে হাউসবোট কেবিন, খাবার, চা-নাস্তা ও দর্শনীয় স্পট ভ্রমণ অন্তর্ভুক্ত। বর্ষা মৌসুমে (জুলাই-সেপ্টেম্বর) অন্তত ২ সপ্তাহ আগে বুকিং দেওয়া নিরাপদ।",
    },
    {
      q: "সেন্ট মার্টিন দ্বীপ ভ্রমণের বর্তমান সরকারি নিয়ম ও জাহাজ চলাচল সময়সূচি কি?",
      a: "পরিবেশ সুরক্ষায় সরকারি নির্দেশনা অনুযায়ী সেন্ট মার্টিনে নভেম্বর থেকে ফেব্রুয়ারি পর্যন্ত পর্যটকবাহী জাহাজ চলাচল করে। কক্সবাজার নুনিয়ারছড়া ও টেকনাফ ঘাট থেকে সকাল ৯:০০/৯:৩০ টায় জাহাজ ছাড়ে এবং সেন্ট মার্টিন থেকে দুপুর ৩:০০ টায় ফেরত আসে। অনলাইন ট্রাভেল পাস নিশ্চিত করে যাওয়া বাধ্যতামূলক।",
    },
  ];

  // FAQPage schema mirroring the visible FAQ accordion below (same faqData)
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqData.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };

  const POPULAR_SEARCH_TAGS = [
    "সাজেক ভ্যালি",
    "কক্সবাজার সৈকত",
    "রাতারগুল বন",
    "শ্রীমঙ্গল চা বাগান",
    "লালবাগ কেল্লা",
    "সেন্ট মার্টিন",
    "পানাম নগর",
    "টাঙ্গুয়ার হাওর",
    "জাফলং",
  ];

  // Spotlight destination (Featured Editor's Pick)
  const spotlightSpot = BANGLADESH_TOURIST_PLACES.find((p) => p.id === "tourist-coxs-bazar") || BANGLADESH_TOURIST_PLACES[0];

  const categoryLabel = (place: TouristPlace) =>
    TOURIST_CATEGORIES.find((c) => c.id === categoryKeyOf(place))?.label ?? place.categoryBn;

  const renderFavoriteButton = (place: TouristPlace) => {
    const isFav = favorites.includes(place.id);
    return (
      <button
        onClick={() => toggleFavorite(place.id)}
        aria-pressed={isFav}
        aria-label={isFav ? "পছন্দের তালিকা থেকে সরান" : "পছন্দের তালিকায় যোগ করুন"}
        title={isFav ? "পছন্দের তালিকা থেকে সরান" : "পছন্দের তালিকায় যোগ করুন"}
        className={`h-10 w-10 rounded-xl border flex items-center justify-center shrink-0 transition-colors cursor-pointer active:scale-95 ${
          isFav
            ? "border-orange-200 bg-orange-50 text-orange-600 dark:border-orange-900 dark:bg-orange-950/50 dark:text-orange-400"
            : "border-zinc-200 bg-zinc-50 text-zinc-500 hover:text-orange-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400"
        }`}
      >
        <TouristCardIcon name="heart" className={`h-4 w-4 ${isFav ? "fill-current" : ""}`} />
      </button>
    );
  };

  const renderShareButton = (place: TouristPlace) => (
    <button
      onClick={() => handleShare(place)}
      aria-label="শেয়ার করুন"
      title="শেয়ার করুন"
      className="h-10 w-10 rounded-xl border border-zinc-200 bg-zinc-50 flex items-center justify-center text-zinc-600 hover:text-orange-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 transition-colors shrink-0 cursor-pointer active:scale-95"
    >
      {copiedId === place.id ? (
        <TouristCardIcon name="check" className="h-4 w-4 text-emerald-600" />
      ) : (
        <TouristCardIcon name="share-2" className="h-4 w-4" />
      )}
    </button>
  );

  const renderPlanButton = (place: TouristPlace, overlay = false) => {
    const inPlan = planIds.includes(place.id);
    return (
      <button
        onClick={() => togglePlan(place.id)}
        aria-pressed={inPlan}
        aria-label={inPlan ? "ভ্রমণ পরিকল্পনা থেকে সরান" : "ভ্রমণ পরিকল্পনায় যোগ করুন"}
        title={inPlan ? "ভ্রমণ পরিকল্পনা থেকে সরান" : "ভ্রমণ পরিকল্পনায় যোগ করুন"}
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors cursor-pointer active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/60 ${
          inPlan
            ? "border-orange-600 bg-orange-600 text-white"
            : overlay
              ? "border-white/60 bg-white/90 text-zinc-600 backdrop-blur-sm hover:text-orange-700 dark:border-zinc-700/60 dark:bg-zinc-900/85 dark:text-zinc-300"
              : "border-zinc-200 bg-zinc-50 text-zinc-500 hover:text-orange-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400"
        }`}
      >
        {inPlan ? <TouristCardIcon name="check" className="h-4 w-4" /> : <TouristCardIcon name="plus" className="h-4 w-4" />}
      </button>
    );
  };

  const renderCompareButton = (place: TouristPlace, overlay = false) => {
    const inCompare = compareIds.includes(place.id);
    return (
      <button
        onClick={() => toggleCompare(place.id)}
        aria-pressed={inCompare}
        aria-label={inCompare ? "তুলনা থেকে সরান" : "তুলনার জন্য বাছুন"}
        title={inCompare ? "তুলনা থেকে সরান" : "তুলনার জন্য বাছুন (সর্বোচ্চ ২টি)"}
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors cursor-pointer active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/60 ${
          inCompare
            ? "border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900"
            : overlay
              ? "border-white/60 bg-white/90 text-zinc-600 backdrop-blur-sm hover:text-orange-700 dark:border-zinc-700/60 dark:bg-zinc-900/85 dark:text-zinc-300"
              : "border-zinc-200 bg-zinc-50 text-zinc-500 hover:text-orange-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400"
        }`}
      >
        <TouristCardIcon name="scale" className="h-4 w-4" />
      </button>
    );
  };

  return (
    <div className="min-h-screen bg-zinc-50 pb-24 dark:bg-zinc-950 font-sans selection:bg-orange-500 selection:text-white">
      <TouristCardIconSprite />
      {/* Schema.org Injections */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Top row: back link + tourist police hotline */}
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 pt-6 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-500 hover:text-orange-700 dark:text-zinc-400 transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{lang === "bn" ? "মূল পাতায় ফিরুন" : "Back to Home"}</span>
        </Link>

        <a
          href="tel:01320-107998"
          className="inline-flex items-center gap-1.5 rounded-full border border-rose-200/80 bg-rose-50/70 px-3 py-1 text-xs font-bold text-rose-700 hover:bg-rose-100 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-300 transition-colors"
        >
          <PhoneCall className="h-3.5 w-3.5" />
          <span>ট্যুরিস্ট পুলিশ: 01320-107998</span>
        </a>
      </div>

      {/* GhureDekho sub-brand hero — structure mirrors the Kagojpotro hero
          (components/KagojpotroHub.tsx) 1:1, with the orange accent in place
          of emerald: floating card, tinted washes, lockup + pill, headline,
          description, CTA row and stats row. */}
      <header className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 mt-5">
        <section className="relative overflow-hidden rounded-[2rem] border border-zinc-200/80 bg-white px-6 py-10 shadow-[0_18px_50px_-20px_rgba(0,0,0,0.18)] ring-1 ring-zinc-950/[0.02] dark:border-zinc-800 dark:bg-zinc-900 dark:shadow-black/40 sm:px-10 sm:py-14">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-orange-400/[0.07] blur-3xl dark:bg-orange-500/[0.06]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-32 -left-16 h-72 w-72 rounded-full bg-amber-400/[0.06] blur-3xl dark:bg-amber-500/[0.05]"
          />
          <div className="relative">
            {/* GhureDekho sub-brand lockup — Concept 4D logo (dark wordmark,
                orange pin as final "o", "A KHUJEDEKHO TRAVEL BRAND" sub-line).
                Animated parent-brand link kept as a small back link below. */}
            <div className="flex flex-wrap items-center gap-3">
              <div>
                <GhureDekhoLogo className="h-auto w-52 text-zinc-900 dark:text-white sm:w-64" />
                <p className="mt-1.5 text-xs font-bold text-zinc-500 dark:text-zinc-400">
                  <span aria-hidden>← </span>
                  <AnimatedBrandLink />
                </p>
              </div>
              <span className="ml-auto inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-[11px] font-black text-orange-700 dark:border-orange-900 dark:bg-orange-950/60 dark:text-orange-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-500 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-orange-500" />
                </span>
                ৬৪ জেলার {bnNum(BANGLADESH_TOURIST_PLACES.length)}টি দর্শনীয় স্থান
              </span>
            </div>

            <h1 className="mt-6 max-w-3xl text-3xl font-black leading-tight tracking-tight text-zinc-900 dark:text-white sm:text-5xl sm:leading-[1.15]">
              {lang === "bn" ? (
                <>
                  বাংলাদেশের{" "}
                  <span className="text-orange-600 dark:text-orange-400">দর্শনীয় স্থান</span>
                  , ভ্রমণ ও অবসর গাইড
                </>
              ) : (
                <>
                  Discover{" "}
                  <span className="text-orange-600 dark:text-orange-400">Bangladesh:</span>{" "}
                  Tourist & Leisure Guide
                </>
              )}
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-500 dark:text-zinc-400 sm:text-base">
              {lang === "bn"
                ? "দেশের ৮ বিভাগের ঐতিহাসিক স্থান, পাহাড়, সমুদ্র, হাওর এবং জেলাভিত্তিক পার্ক ও নদীতীরের অবসর আড্ডাস্থলের সময়সূচি, ফি ও যাতায়াত নির্দেশিকা।"
                : "Explore all 8 divisions: iconic landmarks, hills, beaches, wetlands & local district leisure spots with timings, entry fees & transit routes."}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#tourist-places-list" className={heroPrimaryBtnCls}>
                <Compass className="h-4 w-4" />
                {lang === "bn" ? "সব দর্শনীয় স্থান দেখুন" : "Browse all places"}
              </a>
              <a href="#tourist-faq" className={heroSecondaryBtnCls}>
                {lang === "bn" ? "ভ্রমণ প্রশ্নোত্তর দেখুন" : "Travel FAQs"}
                <ChevronDown className="h-4 w-4" />
              </a>
              <button onClick={openRandomPlace} className={`${heroSecondaryBtnCls} cursor-pointer`}>
                <Shuffle className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                {lang === "bn" ? "আজ কোথায় যাবেন?" : "Surprise me"}
              </button>
              <button onClick={() => setPlannerOpen(true)} className={`${heroSecondaryBtnCls} cursor-pointer`}>
                <ClipboardList className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                {lang === "bn" ? "ভ্রমণ পরিকল্পনা" : "Trip planner"}
                {planIds.length > 0 && (
                  <span className="rounded-full bg-orange-600 px-2 py-0.5 text-[11px] font-black text-white">
                    {bnNum(planIds.length)}
                  </span>
                )}
              </button>
            </div>

            <div className="mt-9 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                { icon: MapPin, value: `${bnNum(BANGLADESH_TOURIST_PLACES.length)}টি`, label: "দর্শনীয় স্থান — সারাদেশজুড়ে ছড়িয়ে" },
                { icon: Compass, value: "৬৪টি জেলা", label: "দেশের সব জেলার জনপ্রিয় পর্যটন স্পট" },
                { icon: Calendar, value: "৮টি বিভাগ", label: "বিভাগভিত্তিক ফিল্টার, সময়সূচি ও ফি গাইড" },
              ].map((s) => (
                <div
                  key={s.label}
                  className="flex items-center gap-3.5 rounded-2xl border border-zinc-200/80 bg-zinc-50/70 px-4 py-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-800/50"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-600/[0.08] text-orange-600 ring-1 ring-inset ring-orange-600/15 dark:bg-orange-500/10 dark:text-orange-400">
                    <s.icon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-base font-black text-zinc-900 dark:text-zinc-100">{s.value}</span>
                    <span className="block text-[11px] font-bold leading-snug text-zinc-500 dark:text-zinc-400">{s.label}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </header>

      {/* Spotlight destination */}
      {spotlightSpot && (
        <section className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 mt-6">
          <div className="rounded-[1.75rem] border border-zinc-200/80 bg-white p-6 shadow-[0_10px_40px_-16px_rgba(0,0,0,0.14)] ring-1 ring-zinc-950/[0.02] transition-shadow duration-300 hover:shadow-[0_16px_48px_-16px_rgba(0,0,0,0.16)] dark:border-zinc-800 dark:bg-zinc-900 dark:shadow-black/40 dark:ring-white/[0.03] sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="inline-flex items-center gap-1 rounded-full bg-orange-50 border border-orange-200 px-2.5 py-0.5 text-[10px] font-black uppercase text-orange-700 dark:bg-orange-950/50 dark:border-orange-900 dark:text-orange-300">
                  <Sparkles className="h-3 w-3" />
                  <span>সপ্তাহের নির্বাচিত আকর্ষণ</span>
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-zinc-100 px-2.5 py-0.5 text-[10px] font-bold text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                  <MapPin className="h-3 w-3 text-orange-600 dark:text-orange-400" />
                  <span>{spotlightSpot.districtBn}, {spotlightSpot.divisionBn}</span>
                </span>
                {spotlightSpot.badgeBn && (
                  <span className="rounded-full bg-zinc-100 dark:bg-zinc-800 px-2.5 py-0.5 text-[10px] font-bold text-zinc-600 dark:text-zinc-400">
                    {spotlightSpot.badgeBn}
                  </span>
                )}
              </div>

              <div>
                <h2 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-zinc-100">
                  {spotlightSpot.nameBn}
                </h2>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-1 line-clamp-2">
                  {spotlightSpot.famousForBn} — {spotlightSpot.specialtyBn}
                </p>
              </div>

              <div className="flex items-center gap-x-4 gap-y-1.5 text-xs font-semibold text-zinc-600 dark:text-zinc-300 flex-wrap">
                <span className="inline-flex items-center gap-1.5">
                  <TouristCardIcon name="calendar" className="h-3.5 w-3.5 text-orange-600 dark:text-orange-400" />
                  <span>সেরা সময়: {spotlightSpot.bestTimeToVisitBn}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <TouristCardIcon name="ticket" className="h-3.5 w-3.5 text-orange-600 dark:text-orange-400" />
                  <span>টিকেট: {spotlightSpot.entryFeeBn}</span>
                </span>
              </div>
            </div>

            {TOURIST_PLACE_PHOTOS[spotlightSpot.id] && (
              <button
                onClick={() => openDetail(spotlightSpot.id)}
                aria-label={`${spotlightSpot.nameBn} বিস্তারিত দেখুন`}
                className="relative block aspect-[16/10] w-full shrink-0 overflow-hidden rounded-2xl lg:w-80 cursor-pointer"
              >
                <Image
                  src={TOURIST_PLACE_PHOTOS[spotlightSpot.id].src}
                  alt={spotlightSpot.nameBn}
                  fill
                  sizes="(max-width: 1024px) 100vw, 320px"
                  className="object-cover"
                />
              </button>
            )}
            <div className="flex items-center gap-2.5 shrink-0">
              <button
                onClick={() => openDetail(spotlightSpot.id)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-orange-600 px-6 py-3 text-sm font-black text-white shadow-lg shadow-orange-600/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-700 hover:shadow-xl hover:shadow-orange-600/25 active:translate-y-0 cursor-pointer"
              >
                <Compass className="h-4 w-4" />
                <span>বিস্তারিত দেখুন</span>
              </button>
              {renderFavoriteButton(spotlightSpot)}
              {renderPlanButton(spotlightSpot)}
              {renderCompareButton(spotlightSpot)}
              {renderShareButton(spotlightSpot)}
            </div>
          </div>
        </section>
      )}

      {/* Recently viewed (this device only, hidden until a place is opened) */}
      {recentPlaces.length > 0 && (
        <section aria-label="সম্প্রতি দেখা স্থান" className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 mt-6">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-orange-600 dark:text-orange-400" />
            <h2 className="text-sm font-black text-zinc-900 dark:text-zinc-100">সম্প্রতি দেখা</h2>
            <button
              onClick={clearRecent}
              aria-label="সম্প্রতি দেখা তালিকা মুছুন"
              className="ml-auto inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold text-zinc-400 transition-colors hover:text-orange-700 dark:hover:text-orange-400 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/60"
            >
              <Trash className="h-3 w-3" />
              মুছুন
            </button>
          </div>
          <div className="mt-3 flex gap-3 overflow-x-auto pb-1 scrollbar-none">
            {recentPlaces.map((place) => {
              const photo = TOURIST_PLACE_PHOTOS[place.id];
              return (
                <button
                  key={place.id}
                  onClick={() => openDetail(place.id)}
                  aria-label={`${place.nameBn} আবার দেখুন`}
                  className="group w-44 shrink-0 overflow-hidden rounded-2xl border border-zinc-200/80 bg-white text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-orange-200 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-orange-900 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/60"
                >
                  <span className="relative block aspect-[16/9] w-full overflow-hidden bg-orange-50 dark:bg-orange-950/30">
                    {photo ? (
                      <Image
                        src={photo.src}
                        alt={place.nameBn}
                        fill
                        sizes="176px"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <span className="flex h-full w-full items-center justify-center text-orange-600/70 dark:text-orange-400/70">
                        <MapPin className="h-6 w-6" />
                      </span>
                    )}
                  </span>
                  <span className="block p-3">
                    <span className="block truncate text-xs font-black text-zinc-900 dark:text-zinc-100">
                      {place.nameBn}
                    </span>
                    <span className="mt-0.5 block truncate text-[11px] font-semibold text-zinc-500 dark:text-zinc-400">
                      {place.districtBn}, {place.divisionBn}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* Search & filter toolbar (sticky on desktop) */}
      <section className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 mt-8 lg:sticky lg:top-4 lg:z-40">
        <div className="rounded-[1.75rem] border border-zinc-200/80 bg-white/95 p-5 shadow-[0_10px_40px_-16px_rgba(0,0,0,0.14)] ring-1 ring-zinc-950/[0.02] backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/95 dark:shadow-black/40 dark:ring-white/[0.03] sm:p-6 space-y-4">
          {/* Origin selector: distance/time are shown from here */}
          <div className="flex flex-col gap-3 rounded-3xl bg-gradient-to-br from-orange-50 via-orange-50/60 to-white p-4 ring-1 ring-inset ring-orange-100 dark:from-orange-950/40 dark:via-orange-950/20 dark:to-zinc-900 dark:ring-orange-900/50 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3 sm:min-w-52">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-orange-600 text-white shadow-md shadow-orange-600/30">
                <Navigation className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-sm font-black text-zinc-900 dark:text-zinc-100">
                  আপনি কোথা থেকে যাবেন?
                </span>
                <span className="block text-[11px] font-semibold text-zinc-500 dark:text-zinc-400">
                  দূরত্ব ও সময় দেখানো হবে {possessiveBn(origin.label)} থেকে
                </span>
              </span>
            </div>
            <div className="flex flex-1 flex-wrap items-center gap-2 sm:justify-end">
              <select
                value={origin.isGeo ? "" : originDistrict}
                onChange={(e) => chooseOriginDistrict(e.target.value)}
                aria-label="যাত্রা শুরুর জেলা বাছুন"
                className="min-w-44 flex-1 rounded-full border border-orange-200 bg-white px-4 py-2.5 text-sm font-black text-zinc-900 shadow-sm transition-shadow focus:outline-none focus:ring-2 focus:ring-orange-500/50 dark:border-orange-900 dark:bg-zinc-900 dark:text-zinc-100 sm:flex-none"
              >
                {origin.isGeo && <option value="">আমার অবস্থান (GPS)</option>}
                {ORIGIN_DISTRICTS.map((d) => (
                  <option key={d.nameEn} value={d.districtBn}>
                    {d.districtBn} জেলা
                  </option>
                ))}
              </select>
              <button
                onClick={useMyLocation}
                aria-pressed={origin.isGeo}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-black transition-all active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/60 ${
                  origin.isGeo
                    ? "bg-orange-600 text-white shadow-md shadow-orange-600/25"
                    : "border border-orange-200 bg-white text-orange-800 hover:bg-orange-50 dark:border-orange-900 dark:bg-zinc-900 dark:text-orange-200 dark:hover:bg-orange-950/40"
                }`}
              >
                <LocateFixed className={`h-4 w-4 ${geoStatus === "loading" ? "animate-spin" : ""}`} />
                {geoStatus === "loading" ? "অবস্থান খুঁজছি…" : "আমার অবস্থান"}
              </button>
            </div>
          </div>
          {geoStatus === "error" && (
            <p role="status" className="rounded-2xl bg-amber-50 px-4 py-2.5 text-xs font-bold text-amber-800 ring-1 ring-inset ring-amber-200 dark:bg-amber-950/40 dark:text-amber-200 dark:ring-amber-900">
              আপনার অবস্থান পাওয়া যায়নি — ব্রাউজারে লোকেশন অনুমতি দিন, অথবা তালিকা থেকে জেলা বেছে নিন।
            </p>
          )}
          {!origin.isDhaka && (
            <p className="px-1 text-[11px] font-semibold leading-relaxed text-zinc-400">
              {origin.label} থেকে দূরত্ব ও সময় আনুমানিক হিসাব (সরলরেখার দূরত্ব থেকে সড়কপথ ধরে) — প্রকৃত রুট, যানজট ও যানবাহনভেদে বদলাতে পারে।
            </p>
          )}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="স্পটের নাম, জেলা বা আকর্ষণ খুঁজুন (যেমন: সাজেক, রাতারগুল, লালবাগ)..."
                aria-label="দর্শনীয় স্থান খুঁজুন"
                className="w-full rounded-full border border-zinc-200 bg-zinc-50 py-3 pl-11 pr-10 text-xs sm:text-sm font-semibold text-zinc-900 placeholder:text-zinc-400 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500/50"
              />
              {search && (
                <button
                  onClick={() => setSearch("")}
                  aria-label="সার্চ মুছুন"
                  className="absolute right-3.5 top-1/2 flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full bg-zinc-200 text-zinc-500 hover:bg-zinc-300 dark:bg-zinc-700"
                >
                  <X className="h-3 w-3" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <select
                value={selectedDistrict}
                onChange={(e) => setSelectedDistrict(e.target.value)}
                aria-label="জেলা বাছুন"
                className="rounded-full border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 px-3.5 py-2.5 text-xs font-bold text-zinc-800 dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-orange-500/50"
              >
                <option value="all">সকল জেলা ({bnNum(availableDistricts.length)})</option>
                {availableDistricts.map((dist) => (
                  <option key={dist} value={dist}>
                    {dist} জেলা ({bnNum(districtCounts[dist] ?? 0)}টি স্থান)
                  </option>
                ))}
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                aria-label="সাজানোর ধরন"
                className="rounded-full border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 px-3.5 py-2.5 text-xs font-bold text-zinc-800 dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-orange-500/50"
              >
                <option value="featured">জনপ্রিয়তা অনুযায়ী</option>
                <option value="name">নাম অনুযায়ী</option>
                <option value="division">বিভাগ অনুযায়ী</option>
                <option value="nearest">{origin.label} থেকে কাছের আগে</option>
              </select>

              <div className="flex items-center rounded-full border border-zinc-200 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-800 p-1">
                <button
                  onClick={() => setViewMode("grid")}
                  aria-label="গ্রিড ভিউ"
                  aria-pressed={viewMode === "grid"}
                  className={`p-1.5 rounded-full transition-colors cursor-pointer ${
                    viewMode === "grid"
                      ? "bg-white dark:bg-zinc-700 text-orange-600 dark:text-orange-400 shadow-xs"
                      : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200"
                  }`}
                  title="গ্রিড ভিউ"
                >
                  <LayoutGrid className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  aria-label="লিস্ট ভিউ"
                  aria-pressed={viewMode === "list"}
                  className={`p-1.5 rounded-full transition-colors cursor-pointer ${
                    viewMode === "list"
                      ? "bg-white dark:bg-zinc-700 text-orange-600 dark:text-orange-400 shadow-xs"
                      : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200"
                  }`}
                  title="লিস্ট ভিউ"
                >
                  <List className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setViewMode("map")}
                  aria-label="ম্যাপ ভিউ"
                  aria-pressed={viewMode === "map"}
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[11px] font-black transition-colors cursor-pointer ${
                    viewMode === "map"
                      ? "bg-orange-600 text-white shadow-sm"
                      : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200"
                  }`}
                  title="ম্যাপ ভিউ"
                >
                  <MapIcon className="h-4 w-4" />
                  ম্যাপ
                </button>
              </div>
            </div>
          </div>

          {/* Popular searches */}
          <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none text-[11px]">
            <span className="text-zinc-400 font-bold shrink-0">জনপ্রিয় সার্চ:</span>
            {POPULAR_SEARCH_TAGS.map((tag) => (
              <button
                key={tag}
                onClick={() => setSearch(tag)}
                className="rounded-full bg-zinc-100 hover:bg-orange-50 hover:text-orange-800 dark:bg-zinc-800 dark:hover:bg-orange-950/60 dark:hover:text-orange-300 text-zinc-600 dark:text-zinc-400 px-3 py-1 font-semibold whitespace-nowrap transition-colors cursor-pointer"
              >
                {tag}
              </button>
            ))}
          </div>

          {/* Division chips with real counts */}
          <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center gap-2 overflow-x-auto scrollbar-none">
            <span className="text-xs font-bold text-zinc-400 shrink-0">বিভাগ:</span>
            {TOURIST_DIVISIONS.map((div) => {
              const isSelected = selectedDivision === div.id;
              return (
                <button
                  key={div.id}
                  onClick={() => {
                    setSelectedDivision(div.id);
                    setSelectedDistrict("all");
                  }}
                  aria-pressed={isSelected}
                  className={`rounded-full px-4 py-2 text-xs font-black whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 active:scale-95 ${
                    isSelected
                      ? "bg-orange-600 text-white shadow-md shadow-orange-600/25"
                      : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
                  }`}
                >
                  <span>{div.label}</span>
                  <span
                    className={`rounded-full px-1.5 text-[10px] font-bold ${
                      isSelected
                        ? "bg-white/25 text-white"
                        : "bg-zinc-200 dark:bg-zinc-700 text-zinc-600 dark:text-zinc-300"
                    }`}
                  >
                    {bnNum(divisionCounts[div.id] ?? 0)}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Category chips with real counts + favorites filter */}
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-none">
            <span className="text-xs font-bold text-zinc-400 shrink-0">ক্যাটাগরি:</span>
            {TOURIST_CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              const Icon = CATEGORY_ICONS[cat.id];
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  aria-pressed={isSelected}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold whitespace-nowrap transition-all cursor-pointer active:scale-95 ${
                    isSelected
                      ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-sm"
                      : "bg-white border border-zinc-200 text-zinc-700 hover:border-orange-200 hover:text-orange-800 dark:bg-zinc-800/80 dark:border-zinc-700 dark:text-zinc-300"
                  }`}
                >
                  {Icon && <Icon className="h-3.5 w-3.5" />}
                  <span>{cat.label}</span>
                  <span className={isSelected ? "text-white/70 dark:text-zinc-500" : "text-zinc-400"}>
                    {bnNum(categoryCounts[cat.id] ?? 0)}
                  </span>
                </button>
              );
            })}
            <button
              onClick={() => setOnlyFavorites((v) => !v)}
              aria-pressed={onlyFavorites}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold whitespace-nowrap transition-all cursor-pointer active:scale-95 ${
                onlyFavorites
                  ? "bg-orange-600 text-white shadow-sm"
                  : "bg-white border border-zinc-200 text-zinc-700 hover:border-orange-200 hover:text-orange-800 dark:bg-zinc-800/80 dark:border-zinc-700 dark:text-zinc-300"
              }`}
            >
              <Heart className={`h-3.5 w-3.5 ${onlyFavorites ? "fill-current" : ""}`} />
              <span>শুধু পছন্দের</span>
              <span className={onlyFavorites ? "text-white/70" : "text-zinc-400"}>
                {bnNum(favorites.length)}
              </span>
            </button>
            <button
              onClick={() => setNearDhaka((v) => !v)}
              aria-pressed={nearOrigin}
              title={`${origin.label} থেকে আনুমানিক আড়াই ঘণ্টার মধ্যে পৌঁছানো যায় এমন স্থান`}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold whitespace-nowrap transition-all cursor-pointer active:scale-95 ${
                nearOrigin
                  ? "bg-orange-600 text-white shadow-sm"
                  : "bg-white border border-zinc-200 text-zinc-700 hover:border-orange-200 hover:text-orange-800 dark:bg-zinc-800/80 dark:border-zinc-700 dark:text-zinc-300"
              }`}
            >
              <TouristCardIcon name="timer" className="h-3.5 w-3.5" />
              <span>{possessiveBn(origin.label)} কাছাকাছি</span>
              <span className={nearOrigin ? "text-white/70" : "text-zinc-400"}>
                {bnNum(nearOriginCount)}
              </span>
            </button>
            <button
              onClick={() => setBestThisMonth((v) => !v)}
              aria-pressed={bestThisMonth}
              title="প্রতিটি স্থানের সেরা ভ্রমণ সময় অনুযায়ী এই মাসে যাওয়া ভালো এমন স্থান"
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold whitespace-nowrap transition-all cursor-pointer active:scale-95 ${
                bestThisMonth
                  ? "bg-orange-600 text-white shadow-sm"
                  : "bg-white border border-zinc-200 text-zinc-700 hover:border-orange-200 hover:text-orange-800 dark:bg-zinc-800/80 dark:border-zinc-700 dark:text-zinc-300"
              }`}
            >
              <CalendarCheck className="h-3.5 w-3.5" />
              <span>
                {currentMonth !== null
                  ? `${MONTH_NAMES_BN[currentMonth]} মাসে সেরা`
                  : "এই মাসে সেরা"}
              </span>
              {bestThisMonthCount !== null && (
                <span className={bestThisMonth ? "text-white/70" : "text-zinc-400"}>
                  {bnNum(bestThisMonthCount)}
                </span>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* Places listing */}
      <main id="tourist-places-list" className="mx-auto max-w-7xl scroll-mt-24 px-3 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Shared favorites list banner (opened via ?list= link) */}
        {sharedList && (
          <div className="flex flex-wrap items-center gap-3 rounded-[1.5rem] border border-orange-200 bg-orange-50/70 px-5 py-4 dark:border-orange-900/60 dark:bg-orange-950/30">
            <span className="inline-flex items-center gap-2 text-sm font-black text-orange-900 dark:text-orange-100">
              <Link2 className="h-4 w-4 text-orange-600 dark:text-orange-400" />
              শেয়ার করা তালিকা দেখছেন — {bnNum(sharedList.length)}টি স্থান
            </span>
            <span className="ml-auto flex flex-wrap items-center gap-2">
              <button
                onClick={mergeSharedListIntoFavorites}
                className="inline-flex items-center gap-1.5 rounded-full bg-orange-600 px-4 py-2 text-xs font-black text-white transition-colors hover:bg-orange-700 cursor-pointer"
              >
                <Heart className="h-3.5 w-3.5" />
                আমার পছন্দে যোগ করুন
              </button>
              <button
                onClick={() => setSharedList(null)}
                className="inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-white px-4 py-2 text-xs font-black text-orange-800 transition-colors hover:bg-orange-100 dark:border-orange-900 dark:bg-zinc-900 dark:text-orange-200 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
                তালিকা বন্ধ করুন
              </button>
            </span>
          </div>
        )}

        {/* Results bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 dark:border-zinc-800 pb-3">
          <h2 className="text-base sm:text-lg font-black text-zinc-900 dark:text-zinc-100">
            {bnNum(sortedPlaces.length)}টি দর্শনীয় স্থান
            {viewMode !== "map" && sortedPlaces.length > visiblePlaces.length && (
              <span className="ml-2 text-xs font-bold text-zinc-400">
                (দেখানো হচ্ছে {bnNum(visiblePlaces.length)}টি)
              </span>
            )}
          </h2>
          <span className="flex flex-wrap items-center gap-2">
          {favorites.length > 0 && (
            <button
              onClick={shareFavoritesList}
              className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 text-xs font-bold text-zinc-600 hover:border-orange-200 hover:text-orange-800 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 transition-colors cursor-pointer"
            >
              {listLinkCopied ? (
                <Check className="h-3.5 w-3.5 text-emerald-600" />
              ) : (
                <Link2 className="h-3.5 w-3.5" />
              )}
              {listLinkCopied ? "লিংক কপি হয়েছে" : "পছন্দের তালিকা শেয়ার করুন"}
            </button>
          )}
          {hasActiveFilters && (
            <button
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 text-xs font-bold text-zinc-600 hover:border-orange-200 hover:text-orange-800 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              ফিল্টার রিসেট করুন
            </button>
          )}
          </span>
        </div>

        {sortedPlaces.length === 0 ? (
          <div className="rounded-[1.75rem] border border-dashed border-zinc-300 bg-white p-12 text-center dark:border-zinc-800 dark:bg-zinc-900 space-y-4">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50 text-orange-600 dark:bg-orange-950/50 dark:text-orange-400">
              {onlyFavorites ? <Heart className="h-7 w-7" /> : <Compass className="h-7 w-7" />}
            </div>
            <div className="max-w-md mx-auto">
              <h3 className="text-base font-black text-zinc-900 dark:text-zinc-100">
                {onlyFavorites && favorites.length === 0
                  ? "পছন্দের তালিকা এখনো খালি"
                  : "কোনো দর্শনীয় স্থান খুঁজে পাওয়া যায়নি"}
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 leading-relaxed">
                {onlyFavorites && favorites.length === 0
                  ? "যেকোনো স্থানের কার্ডে হার্ট আইকনে চাপ দিলে সেটি এই ডিভাইসের পছন্দের তালিকায় জমা থাকবে।"
                  : "আপনার দেওয়া সার্চ বা ফিল্টারের সাথে মিল রেখে কোনো স্পট পাওয়া যায়নি। ফিল্টার রিসেট করে আবার চেষ্টা করুন।"}
              </p>
            </div>
            <button
              onClick={resetFilters}
              className="inline-flex items-center gap-2 rounded-full bg-orange-600 px-6 py-2.5 text-xs font-black text-white shadow-md shadow-orange-600/25 hover:bg-orange-700 transition-colors cursor-pointer"
            >
              সকল দর্শনীয় স্থান দেখুন
            </button>
          </div>
        ) : viewMode === "map" ? (
          <div className="space-y-3">
            <TouristPlacesMap
              places={sortedPlaces.flatMap((place) => {
                const coords = placeCoords(place);
                return coords
                  ? [
                      {
                        id: place.id,
                        nameBn: place.nameBn,
                        districtBn: place.districtBn,
                        lat: coords.lat,
                        lng: coords.lng,
                        chip: chipFor(place),
                        photoSrc: TOURIST_PLACE_PHOTOS[place.id]?.src ?? null,
                      },
                    ]
                  : [];
              })}
              origin={{ lat: origin.lat, lng: origin.lng, label: origin.label }}
              onSelect={openDetail}
            />
            <p className="flex flex-wrap items-center gap-x-4 gap-y-1 px-1 text-[11px] font-semibold text-zinc-400">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-orange-600" />
                দর্শনীয় স্থান ({bnNum(sortedPlaces.length)}টি, ফিল্টার অনুযায়ী)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-900 dark:bg-zinc-100" />
                {origin.label} — যাত্রা শুরু
              </span>
              <span>পিনে চাপ দিলে ছবিসহ তথ্য ও বিস্তারিত বোতাম আসবে।</span>
            </p>
          </div>
        ) : viewMode === "grid" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {visiblePlaces.map((place) => {
              const iconName = CATEGORY_ICON_NAMES[categoryKeyOf(place)] ?? "sparkles";
              const photo = TOURIST_PLACE_PHOTOS[place.id];
              const duration = chipFor(place);
              return (
                <article
                  key={place.id}
                  className="group flex flex-col justify-between overflow-hidden rounded-[1.75rem] border border-zinc-200/80 bg-white shadow-[0_10px_40px_-16px_rgba(0,0,0,0.12)] ring-1 ring-zinc-950/[0.02] transition-all duration-300 hover:-translate-y-0.5 hover:border-orange-200 hover:shadow-[0_16px_48px_-16px_rgba(0,0,0,0.16)] dark:border-zinc-800 dark:bg-zinc-900 dark:shadow-black/40 dark:ring-white/[0.03] dark:hover:border-orange-900"
                >
                  <div className="relative shrink-0">
                  <button
                    onClick={() => openDetail(place.id)}
                    aria-label={`${place.nameBn} বিস্তারিত দেখুন`}
                    className="relative block aspect-[16/10] w-full overflow-hidden bg-orange-50 dark:bg-orange-950/30 cursor-pointer"
                  >
                    {photo ? (
                      <Image
                        src={photo.src}
                        alt={place.nameBn}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 400px"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <span className="flex h-full w-full flex-col items-center justify-center gap-2 text-orange-600/70 dark:text-orange-400/70">
                        <TouristCardIcon name={iconName} className="h-10 w-10" />
                        <span className="text-[11px] font-black">{place.districtBn} জেলা</span>
                      </span>
                    )}
                    {duration && (
                      <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-zinc-950/70 px-2.5 py-1 text-[10px] font-black text-white backdrop-blur-sm">
                        <TouristCardIcon name="timer" className="h-3 w-3" />
                        {duration}
                      </span>
                    )}
                  </button>
                  <div className="absolute right-3 top-3 flex gap-2">
                    {renderPlanButton(place, true)}
                    {renderCompareButton(place, true)}
                  </div>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-500 dark:text-zinc-400">
                        <TouristCardIcon name="map-pin" className="h-3.5 w-3.5 text-orange-600 dark:text-orange-400 shrink-0" />
                        {place.districtBn}, {place.divisionBn}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-zinc-100 px-2.5 py-0.5 text-[10px] font-black text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                        <TouristCardIcon name={iconName} className="h-3 w-3 text-orange-600 dark:text-orange-400" />
                        {categoryLabel(place)}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-lg font-black leading-snug text-zinc-900 transition-colors group-hover:text-orange-700 dark:text-zinc-100 dark:group-hover:text-orange-400">
                        <button
                          onClick={() => openDetail(place.id)}
                          className="text-left cursor-pointer"
                        >
                          {place.nameBn}
                        </button>
                      </h3>
                      <p className="mt-0.5 text-xs font-medium text-zinc-400">{place.nameEn}</p>
                      {place.badgeBn && (
                        <span className="mt-2 inline-block rounded-full bg-orange-50 px-2.5 py-0.5 text-[10px] font-black text-orange-700 dark:bg-orange-950/50 dark:text-orange-300">
                          {place.badgeBn}
                        </span>
                      )}
                    </div>

                    <p className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-300 line-clamp-2">
                      {place.famousForBn}
                    </p>

                    <dl className="space-y-1.5 text-xs text-zinc-600 dark:text-zinc-300">
                      <div className="flex items-start gap-2">
                        <TouristCardIcon name="calendar" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange-600 dark:text-orange-400" />
                        <span className="line-clamp-1">
                          <strong className="font-bold">সেরা সময়:</strong> {place.bestTimeToVisitBn}
                        </span>
                      </div>
                      <div className="flex items-start gap-2">
                        <TouristCardIcon name="ticket" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange-600 dark:text-orange-400" />
                        <span className="line-clamp-1">
                          <strong className="font-bold">প্রবেশ ফি:</strong> {place.entryFeeBn}
                        </span>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-5 flex items-center gap-2 border-t border-zinc-100 pt-4 dark:border-zinc-800">
                    <button
                      onClick={() => openDetail(place.id)}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-orange-600 px-3 py-2.5 text-xs font-black text-white transition-colors hover:bg-orange-700 active:scale-[0.98] cursor-pointer"
                    >
                      <TouristCardIcon name="compass" className="h-3.5 w-3.5" />
                      বিস্তারিত ও রুট
                    </button>
                    <a
                      href={place.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="গুগল ম্যাপসে দেখুন"
                      title="গুগল ম্যাপসে দেখুন"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-600 transition-colors hover:text-orange-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                    >
                      <TouristCardIcon name="navigation" className="h-4 w-4" />
                    </a>
                    {renderFavoriteButton(place)}
                    {renderShareButton(place)}
                  </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="space-y-3">
            {visiblePlaces.map((place) => {
              const iconName = CATEGORY_ICON_NAMES[categoryKeyOf(place)] ?? "sparkles";
              const photo = TOURIST_PLACE_PHOTOS[place.id];
              return (
                <article
                  key={place.id}
                  className="flex flex-col gap-4 rounded-[1.75rem] border border-zinc-200/80 bg-white p-5 shadow-[0_10px_40px_-16px_rgba(0,0,0,0.12)] ring-1 ring-zinc-950/[0.02] transition-all hover:border-orange-200 dark:border-zinc-800 dark:bg-zinc-900 dark:shadow-black/40 dark:ring-white/[0.03] dark:hover:border-orange-900 lg:flex-row lg:items-center lg:justify-between"
                >
                  {photo && (
                    <button
                      onClick={() => openDetail(place.id)}
                      aria-label={`${place.nameBn} বিস্তারিত দেখুন`}
                      className="relative block aspect-[16/10] w-full shrink-0 overflow-hidden rounded-2xl lg:aspect-auto lg:h-28 lg:w-44 cursor-pointer"
                    >
                      <Image
                        src={photo.src}
                        alt={place.nameBn}
                        fill
                        sizes="(max-width: 1024px) 100vw, 176px"
                        className="object-cover"
                      />
                    </button>
                  )}
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold text-zinc-500 dark:text-zinc-400">
                      <span className="inline-flex items-center gap-1">
                        <TouristCardIcon name="map-pin" className="h-3.5 w-3.5 text-orange-600 dark:text-orange-400" />
                        {place.districtBn}, {place.divisionBn}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-zinc-100 px-2.5 py-0.5 text-[10px] font-black text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                        <TouristCardIcon name={iconName} className="h-3 w-3 text-orange-600 dark:text-orange-400" />
                        {categoryLabel(place)}
                      </span>
                      {place.badgeBn && (
                        <span className="rounded-full bg-orange-50 px-2.5 py-0.5 text-[10px] font-black text-orange-700 dark:bg-orange-950/50 dark:text-orange-300">
                          {place.badgeBn}
                        </span>
                      )}
                    </div>
                    <h3 className="text-base font-black text-zinc-900 dark:text-zinc-100">
                      <button
                        onClick={() => openDetail(place.id)}
                        className="text-left hover:text-orange-700 dark:hover:text-orange-400 cursor-pointer"
                      >
                        {place.nameBn}
                      </button>
                      <span className="ml-2 text-xs font-medium text-zinc-400">{place.nameEn}</span>
                    </h3>
                    <p className="text-xs text-zinc-600 dark:text-zinc-300 line-clamp-1">
                      {place.famousForBn}
                    </p>
                    <p className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] font-semibold text-zinc-500 dark:text-zinc-400">
                      <span className="inline-flex items-center gap-1">
                        <TouristCardIcon name="calendar" className="h-3.5 w-3.5 text-orange-600 dark:text-orange-400" />
                        {place.bestTimeToVisitBn}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <TouristCardIcon name="ticket" className="h-3.5 w-3.5 text-orange-600 dark:text-orange-400" />
                        {place.entryFeeBn}
                      </span>
                      {chipFor(place) && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-orange-50 px-2 py-0.5 font-black text-orange-700 dark:bg-orange-950/50 dark:text-orange-300">
                          <TouristCardIcon name="timer" className="h-3.5 w-3.5" />
                          {chipFor(place)}
                        </span>
                      )}
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-wrap items-center gap-2">
                    <button
                      onClick={() => openDetail(place.id)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-orange-600 px-4 py-2.5 text-xs font-black text-white transition-colors hover:bg-orange-700 active:scale-[0.98] cursor-pointer"
                    >
                      <TouristCardIcon name="compass" className="h-3.5 w-3.5" />
                      বিস্তারিত
                    </button>
                    <a
                      href={place.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="গুগল ম্যাপসে দেখুন"
                      title="গুগল ম্যাপসে দেখুন"
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-zinc-600 transition-colors hover:text-orange-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                    >
                      <TouristCardIcon name="navigation" className="h-4 w-4" />
                    </a>
                    {renderFavoriteButton(place)}
                    {renderPlanButton(place)}
                    {renderCompareButton(place)}
                    {renderShareButton(place)}
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Show more (keeps the initial page light) */}
        {viewMode !== "map" && sortedPlaces.length > visiblePlaces.length && (
          <div className="pt-2 text-center">
            <button
              onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
              className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-7 py-3 text-sm font-black text-zinc-700 shadow-sm transition-all hover:-translate-y-0.5 hover:border-orange-200 hover:text-orange-800 hover:shadow-md dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 cursor-pointer"
            >
              আরও স্থান দেখুন
              <span className="text-xs font-bold text-zinc-400">
                (বাকি {bnNum(sortedPlaces.length - visiblePlaces.length)}টি)
              </span>
              <ChevronDown className="h-4 w-4" />
            </button>
          </div>
        )}
      </main>

      {/* Travel safety & tourist police */}
      <section className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 py-6">
        <div className="rounded-[1.75rem] border border-zinc-200/80 bg-white p-6 shadow-[0_10px_40px_-16px_rgba(0,0,0,0.14)] ring-1 ring-zinc-950/[0.02] dark:border-zinc-800 dark:bg-zinc-900 dark:shadow-black/40 dark:ring-white/[0.03] sm:p-8 space-y-6">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-orange-600/[0.08] text-orange-600 ring-1 ring-inset ring-orange-600/15 dark:bg-orange-500/10 dark:text-orange-400">
              <ShieldAlert className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-xl font-black tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-2xl">
                ভ্রমণ নিরাপত্তা ও ট্যুরিস্ট পুলিশ জরুরি সহায়িকা
              </h3>
              <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                নিরাপদ ও আনন্দদায়ক ভ্রমণের জন্য সরকারি নির্দেশনা ও হেল্পলাইন
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 text-xs md:grid-cols-3">
            <div className="space-y-2 rounded-2xl border border-zinc-200/70 bg-zinc-50/70 p-4 dark:border-zinc-800 dark:bg-zinc-800/50">
              <h4 className="flex items-center gap-1.5 font-black text-zinc-900 dark:text-zinc-100">
                <PhoneCall className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                ট্যুরিস্ট পুলিশ হটলাইন
              </h4>
              <p className="leading-relaxed text-zinc-600 dark:text-zinc-300">
                যেকোনো হয়রানি, দুর্ঘটনা বা সহায়তায় সরাসরি কল করুন:{" "}
                <a href="tel:01320-107998" className="font-black text-orange-700 hover:underline dark:text-orange-400">01320-107998</a>,{" "}
                <a href="tel:01320-222222" className="font-black text-orange-700 hover:underline dark:text-orange-400">01320-222222</a>{" "}
                অথবা জাতীয় হেল্পলাইন{" "}
                <a href="tel:999" className="font-black text-orange-700 hover:underline dark:text-orange-400">৯৯৯</a>-এ।
              </p>
            </div>

            <div className="space-y-2 rounded-2xl border border-zinc-200/70 bg-zinc-50/70 p-4 dark:border-zinc-800 dark:bg-zinc-800/50">
              <h4 className="flex items-center gap-1.5 font-black text-zinc-900 dark:text-zinc-100">
                <Mountain className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                পাহাড় ও ঝর্ণা ভ্রমণ নিয়ম
              </h4>
              <p className="leading-relaxed text-zinc-600 dark:text-zinc-300">
                সাজেক ও বান্দরবানের দূরবর্তী ট্রেইলে সেনাবাহিনীর নির্ধারিত নিরাপত্তা এসকর্ট মেনে চলুন। ঝর্ণা ও পাহাড়ি খাদে লাইফ জ্যাকেট ও গ্রিপ জুতো ব্যবহার করুন।
              </p>
            </div>

            <div className="space-y-2 rounded-2xl border border-zinc-200/70 bg-zinc-50/70 p-4 dark:border-zinc-800 dark:bg-zinc-800/50">
              <h4 className="flex items-center gap-1.5 font-black text-zinc-900 dark:text-zinc-100">
                <Waves className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                সমুদ্র ও হাওর সতর্কতা
              </h4>
              <p className="leading-relaxed text-zinc-600 dark:text-zinc-300">
                কক্সবাজার ও কুয়াকাটায় লাল নিশানের সময় সাগরে নামবেন না। টাঙ্গুয়ার হাওর ও কাপ্তাই লেকে ইঞ্জিন বোটে চড়ার সময় সর্বদা লাইফ জ্যাকেট পরিধান করুন।
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ accordion */}
      <section id="tourist-faq" className="mx-auto max-w-7xl scroll-mt-24 px-3 sm:px-6 lg:px-8 py-8">
        <div className="rounded-[1.75rem] border border-zinc-200/80 bg-white p-6 shadow-[0_10px_40px_-16px_rgba(0,0,0,0.14)] ring-1 ring-zinc-950/[0.02] transition-shadow duration-300 hover:shadow-[0_16px_48px_-16px_rgba(0,0,0,0.16)] dark:border-zinc-800 dark:bg-zinc-900 dark:shadow-black/40 dark:ring-white/[0.03] sm:p-8 space-y-6">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-orange-600/[0.08] text-orange-600 ring-1 ring-inset ring-orange-600/15 dark:bg-orange-500/10 dark:text-orange-400 dark:ring-orange-500/20">
              <HelpCircle className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[11px] font-black uppercase tracking-[0.18em] text-orange-600/90 dark:text-orange-400">
                সচরাচর জিজ্ঞাসা
              </p>
              <h3 className="mt-1 text-xl font-black tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-2xl">
                ভ্রমণকারীদের সচরাচর জিজ্ঞাসিত প্রশ্নোত্তর (FAQ)
              </h3>
            </div>
          </div>

          <div className="space-y-3">
            {faqData.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-zinc-200/80 dark:border-zinc-800 overflow-hidden transition-colors"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full p-4 text-left flex items-center justify-between gap-3 bg-zinc-50/60 dark:bg-zinc-800/40 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                  >
                    <span className="text-xs sm:text-sm font-black text-zinc-900 dark:text-zinc-100">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 text-zinc-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-orange-600" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="p-4 bg-white dark:bg-zinc-900 border-t border-zinc-100 dark:border-zinc-800 text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Place detail modal */}
      {detailPlace && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-zinc-950/50 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={detailPlace.nameBn}
          onClick={() => setDetailId(null)}
        >
          <div
            className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-[1.75rem] bg-white p-6 shadow-2xl dark:bg-zinc-900 sm:rounded-[1.75rem] sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            {TOURIST_PLACE_PHOTOS[detailPlace.id] && (
              <figure className="mb-5">
                <button
                  onClick={() => setLightboxId(detailPlace.id)}
                  aria-label={`${detailPlace.nameBn}-এর ছবি বড় করে দেখুন`}
                  className="group relative block aspect-[16/9] w-full overflow-hidden rounded-2xl bg-orange-50 dark:bg-orange-950/30 cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/60"
                >
                  <Image
                    src={TOURIST_PLACE_PHOTOS[detailPlace.id].src}
                    alt={detailPlace.nameBn}
                    fill
                    sizes="(max-width: 640px) 100vw, 672px"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-zinc-950/70 px-2.5 py-1 text-[10px] font-black text-white backdrop-blur-sm">
                    <Maximize2 className="h-3 w-3" />
                    বড় করে দেখুন
                  </span>
                </button>
                <figcaption className="mt-1.5 text-right text-[10px] font-semibold text-zinc-400">
                  ছবি: {TOURIST_PLACE_PHOTOS[detailPlace.id].credit} •{" "}
                  {TOURIST_PLACE_PHOTOS[detailPlace.id].license} •{" "}
                  <a
                    href={TOURIST_PLACE_PHOTOS[detailPlace.id].sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-dotted underline-offset-2 hover:text-orange-700 dark:hover:text-orange-400"
                  >
                    Wikimedia Commons
                  </a>
                </figcaption>
              </figure>
            )}
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold text-zinc-500 dark:text-zinc-400">
                  <span className="inline-flex items-center gap-1">
                    <TouristCardIcon name="map-pin" className="h-3.5 w-3.5 text-orange-600 dark:text-orange-400" />
                    {detailPlace.districtBn}, {detailPlace.divisionBn}
                  </span>
                  <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-[10px] font-black text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                    {categoryLabel(detailPlace)}
                  </span>
                  {detailPlace.badgeBn && (
                    <span className="rounded-full bg-orange-50 px-2.5 py-0.5 text-[10px] font-black text-orange-700 dark:bg-orange-950/50 dark:text-orange-300">
                      {detailPlace.badgeBn}
                    </span>
                  )}
                </div>
                <h3 className="mt-2 text-2xl font-black leading-snug text-zinc-900 dark:text-zinc-100">
                  {detailPlace.nameBn}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-zinc-400">{detailPlace.nameEn}</p>
              </div>
              <button
                onClick={() => setDetailId(null)}
                aria-label="বন্ধ করুন"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-zinc-600 transition-colors hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
              <p>
                <strong className="font-black text-zinc-900 dark:text-zinc-100">মূল আকর্ষণ:</strong>{" "}
                {detailPlace.famousForBn}
              </p>
              <p>
                <strong className="font-black text-zinc-900 dark:text-zinc-100">বিশেষত্ব:</strong>{" "}
                {detailPlace.specialtyBn}
              </p>
            </div>

            <dl className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                { icon: Calendar, label: "ভ্রমণের সেরা সময়", value: detailPlace.bestTimeToVisitBn },
                { icon: Ticket, label: "প্রবেশ ফি", value: detailPlace.entryFeeBn },
                { icon: Clock, label: "সময়সূচি", value: detailPlace.timingsBn },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-zinc-200/70 bg-zinc-50/70 p-3.5 dark:border-zinc-800 dark:bg-zinc-800/50"
                >
                  <dt className="flex items-center gap-1.5 text-[11px] font-black text-zinc-500 dark:text-zinc-400">
                    <item.icon className="h-3.5 w-3.5 text-orange-600 dark:text-orange-400" />
                    {item.label}
                  </dt>
                  <dd className="mt-1.5 text-xs font-semibold leading-relaxed text-zinc-800 dark:text-zinc-200">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-5 rounded-2xl border border-orange-100 bg-orange-50/60 p-4 dark:border-orange-900/50 dark:bg-orange-950/30">
              <h4 className="flex items-center gap-1.5 text-xs font-black text-orange-900 dark:text-orange-200">
                <Route className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                কীভাবে যাবেন
              </h4>
              {!origin.isDhaka && estimates.get(detailPlace.id) && (
                <div className="mt-3 space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-2xl bg-white/80 p-3.5 text-center ring-1 ring-inset ring-orange-100 dark:bg-zinc-900/70 dark:ring-orange-900/50">
                      <p className="text-lg font-black text-zinc-900 dark:text-zinc-100">
                        {bnNum(Math.round(estimates.get(detailPlace.id)!.roadKm))} কিমি
                      </p>
                      <p className="mt-0.5 text-[10px] font-bold text-zinc-500 dark:text-zinc-400">
                        {origin.label} থেকে আনুমানিক সড়ক দূরত্ব
                      </p>
                    </div>
                    <div className="rounded-2xl bg-white/80 p-3.5 text-center ring-1 ring-inset ring-orange-100 dark:bg-zinc-900/70 dark:ring-orange-900/50">
                      <p className="text-lg font-black text-zinc-900 dark:text-zinc-100">
                        প্রায় {formatHoursBn(estimates.get(detailPlace.id)!.hours)}
                      </p>
                      <p className="mt-0.5 text-[10px] font-bold text-zinc-500 dark:text-zinc-400">
                        আনুমানিক যাতায়াতের সময়
                      </p>
                    </div>
                  </div>
                  <p className="text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">
                    {origin.label} থেকে সরাসরি বাস/ট্রেন আছে কিনা স্থানীয় টার্মিনালে যাচাই করুন; প্রয়োজনে কাছের বড় শহর ({detailPlace.districtBn}) হয়ে যান। দ্বীপ, হাওর বা পাহাড়ি এলাকায় শেষ ধাপে নৌকা/জিপ লাগতে পারে।
                  </p>
                  <a
                    href={`https://www.google.com/maps/dir/?api=1&origin=${origin.lat},${origin.lng}&destination=${placeCoords(detailPlace)?.lat},${placeCoords(detailPlace)?.lng}&travelmode=driving`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-orange-600 px-4 py-2 text-xs font-black text-white shadow-md shadow-orange-600/25 transition-all hover:bg-orange-700 active:scale-95"
                  >
                    <Navigation className="h-3.5 w-3.5" />
                    {origin.label} থেকে গুগল ম্যাপসে রুট দেখুন
                  </a>
                  <p className="text-[10px] font-semibold leading-relaxed text-zinc-400">
                    দূরত্ব ও সময় আনুমানিক হিসাব — সরলরেখার দূরত্ব থেকে সড়কপথ ও গড় গতি ধরে। প্রকৃত রুট ও যানজটভেদে বদলাতে পারে।
                  </p>
                </div>
              )}
              {origin.isDhaka && TOURIST_TRAVEL_INFO[detailPlace.id] && (
                <>
                  <p className="mt-2.5 flex items-start gap-2 text-xs font-bold leading-relaxed text-zinc-800 dark:text-zinc-100">
                    <Timer className="mt-0.5 h-4 w-4 shrink-0 text-orange-600 dark:text-orange-400" />
                    <span>
                      কতক্ষণ লাগবে: {TOURIST_TRAVEL_INFO[detailPlace.id].durationBn}
                    </span>
                  </p>
                  <ul className="mt-3 space-y-2">
                    {TOURIST_TRAVEL_INFO[detailPlace.id].modes.map((m) => {
                      const meta = TRAVEL_MODE_META[m.mode];
                      return (
                        <li key={m.mode} className="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">
                          <span className="mt-0.5 inline-flex shrink-0 items-center gap-1 rounded-full bg-white px-2 py-0.5 text-[10px] font-black text-orange-700 ring-1 ring-inset ring-orange-200 dark:bg-zinc-900 dark:text-orange-300 dark:ring-orange-900">
                            <meta.icon className="h-3 w-3" />
                            {meta.label}
                          </span>
                          <span>{m.detailBn}</span>
                        </li>
                      );
                    })}
                  </ul>
                  <p className="mt-3 rounded-xl bg-orange-600/[0.08] px-3 py-2.5 text-xs font-bold leading-relaxed text-orange-900 ring-1 ring-inset ring-orange-600/15 dark:bg-orange-500/10 dark:text-orange-100">
                    সহজ রুট: {TOURIST_TRAVEL_INFO[detailPlace.id].suggestedBn}
                  </p>
                </>
              )}
              <p className="mt-3 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">
                <strong className="font-black">শেষ ধাপ:</strong> {detailPlace.howToReachBn}
              </p>
              <p className="mt-2 text-[10px] font-semibold text-zinc-400">
                সময় আনুমানিক; যাত্রার আগে বাস/ট্রেন/লঞ্চের হালনাগাদ সময়সূচি যাচাই করে নিন।
              </p>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-zinc-500 dark:text-zinc-400">
              <span className="inline-flex items-center gap-1.5">
                <ShieldAlert className="h-3.5 w-3.5 text-orange-600 dark:text-orange-400" />
                নিকটবর্তী জরুরি সেবা: {detailPlace.emergencyNearbyBn}
              </span>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              <a
                href={detailPlace.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-orange-600 px-4 py-3 text-xs font-black text-white transition-colors hover:bg-orange-700 active:scale-[0.98]"
              >
                <TouristCardIcon name="navigation" className="h-4 w-4" />
                গুগল ম্যাপসে দেখুন
              </a>
              <a
                href={`tel:${detailPlace.policePhone || detailPlace.emergencyPhone || "999"}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-black text-rose-700 transition-colors hover:bg-rose-100 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-300"
              >
                <PhoneCall className="h-4 w-4" />
                জরুরি কল
              </a>
              {renderFavoriteButton(detailPlace)}
              {renderShareButton(detailPlace)}
            </div>
            <div className="mt-2.5 flex flex-wrap items-center gap-2">
              <button
                onClick={() => togglePlan(detailPlace.id)}
                aria-pressed={planIds.includes(detailPlace.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-4 py-2.5 text-xs font-black transition-colors cursor-pointer active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/60 ${
                  planIds.includes(detailPlace.id)
                    ? "border-orange-600 bg-orange-600 text-white"
                    : "border-orange-200 bg-orange-50 text-orange-800 hover:bg-orange-100 dark:border-orange-900 dark:bg-orange-950/40 dark:text-orange-200"
                }`}
              >
                {planIds.includes(detailPlace.id) ? <Check className="h-4 w-4" /> : <ClipboardList className="h-4 w-4" />}
                {planIds.includes(detailPlace.id) ? "পরিকল্পনায় আছে" : "পরিকল্পনায় যোগ করুন"}
              </button>
              <button
                onClick={() => toggleCompare(detailPlace.id)}
                aria-pressed={compareIds.includes(detailPlace.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-4 py-2.5 text-xs font-black transition-colors cursor-pointer active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/60 ${
                  compareIds.includes(detailPlace.id)
                    ? "border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900"
                    : "border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-orange-200 hover:text-orange-800 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                }`}
              >
                <TouristCardIcon name="scale" className="h-4 w-4" />
                {compareIds.includes(detailPlace.id) ? "তুলনায় আছে" : "তুলনায় যোগ করুন"}
              </button>
              {planIds.length > 0 && (
                <button
                  onClick={() => {
                    setDetailId(null);
                    setPlannerOpen(true);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-black text-orange-700 underline decoration-dotted underline-offset-4 hover:text-orange-800 dark:text-orange-400 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/60"
                >
                  পরিকল্পনা দেখুন ({bnNum(planIds.length)}টি)
                </button>
              )}
            </div>

            {nearbyPlaces.length > 0 && (
              <div className="mt-7 border-t border-zinc-100 pt-5 dark:border-zinc-800">
                <h4 className="text-sm font-black text-zinc-900 dark:text-zinc-100">
                  কাছাকাছি আরও স্থান
                </h4>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {nearbyPlaces.map((near) => (
                    <button
                      key={near.id}
                      onClick={() => openDetail(near.id)}
                      className="rounded-2xl border border-zinc-200/80 bg-zinc-50/70 p-3.5 text-left transition-all hover:border-orange-200 hover:bg-orange-50/50 dark:border-zinc-800 dark:bg-zinc-800/50 dark:hover:border-orange-900 cursor-pointer"
                    >
                      <span className="block truncate text-sm font-black text-zinc-900 dark:text-zinc-100">
                        {near.nameBn}
                      </span>
                      <span className="mt-0.5 flex items-center gap-1 text-[11px] font-semibold text-zinc-500 dark:text-zinc-400">
                        <MapPin className="h-3 w-3 text-orange-600 dark:text-orange-400" />
                        {near.districtBn} • {categoryLabel(near)}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Floating plan / compare tray */}
      {(planIds.length > 0 || compareIds.length > 0) && !plannerOpen && !compareOpen && (
        <div className="fixed inset-x-3 bottom-4 z-40 mx-auto flex max-w-xl flex-wrap items-center justify-center gap-2 rounded-full border border-zinc-200/80 bg-white/95 px-3 py-2 shadow-[0_16px_48px_-16px_rgba(0,0,0,0.35)] backdrop-blur dark:border-zinc-700 dark:bg-zinc-900/95 sm:inset-x-6">
          {planIds.length > 0 && (
            <button
              onClick={() => setPlannerOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full bg-orange-600 px-4 py-2 text-xs font-black text-white transition-colors hover:bg-orange-700 cursor-pointer active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/60"
            >
              <ClipboardList className="h-4 w-4" />
              ভ্রমণ পরিকল্পনা ({bnNum(planIds.length)}টি)
            </button>
          )}
          {compareIds.length > 0 && (
            <>
              <span className="max-w-[10rem] truncate text-[11px] font-bold text-zinc-500 dark:text-zinc-400 sm:max-w-[14rem]">
                তুলনা: {comparePlaces.map((place) => place.nameBn).join(" বনাম ")}
                {compareIds.length < 2 ? " — আরেকটি বাছুন" : ""}
              </span>
              <button
                onClick={() => setCompareOpen(true)}
                disabled={compareIds.length < 2}
                className="inline-flex items-center gap-1.5 rounded-full bg-zinc-900 px-4 py-2 text-xs font-black text-white transition-colors hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white cursor-pointer active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/60"
              >
                <TouristCardIcon name="scale" className="h-4 w-4" />
                তুলনা করুন
              </button>
              <button
                onClick={() => setCompareIds([])}
                aria-label="তুলনার বাছাই মুছুন"
                className="flex h-8 w-8 items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/60"
              >
                <X className="h-4 w-4" />
              </button>
            </>
          )}
        </div>
      )}

      {/* Trip planner panel */}
      {plannerOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-end justify-center bg-zinc-950/50 backdrop-blur-sm sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="ভ্রমণ পরিকল্পনা"
          onClick={() => setPlannerOpen(false)}
        >
          <div
            className="ghure-plan-print max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-[1.75rem] bg-white p-6 shadow-2xl dark:bg-zinc-900 sm:rounded-[1.75rem] sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="flex items-center gap-2 text-xl font-black tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-2xl">
                  <ClipboardList className="h-6 w-6 text-orange-600 dark:text-orange-400" />
                  ভ্রমণ পরিকল্পনা
                </h3>
                <p className="mt-1 text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                  ঘুরে দেখো • GhureDekho — পছন্দের স্থানগুলো এক জায়গায় সাজানো
                </p>
              </div>
              <button
                onClick={() => setPlannerOpen(false)}
                aria-label="পরিকল্পনা বন্ধ করুন"
                className="no-print flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-zinc-600 transition-colors hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/60"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {planPlaces.length === 0 ? (
              <div className="mt-6 rounded-2xl border border-dashed border-zinc-300 p-8 text-center dark:border-zinc-700">
                <ClipboardList className="mx-auto h-8 w-8 text-orange-600/70 dark:text-orange-400/70" />
                <p className="mt-3 text-sm font-black text-zinc-900 dark:text-zinc-100">
                  পরিকল্পনা এখনো খালি
                </p>
                <p className="mx-auto mt-1 max-w-sm text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                  যেকোনো স্থানের কার্ডে যোগ (+) বোতামে চাপ দিলে সেটি এখানে জমা হবে। পছন্দের তালিকা থাকলে সেখান থেকেও একবারে যোগ করা যায়।
                </p>
                {favoritesNotInPlan.length > 0 && (
                  <button
                    onClick={addFavoritesToPlan}
                    className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-orange-600 px-5 py-2.5 text-xs font-black text-white transition-colors hover:bg-orange-700 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/60"
                  >
                    <Heart className="h-4 w-4" />
                    পছন্দের {bnNum(favoritesNotInPlan.length)}টি স্থান যোগ করুন
                  </button>
                )}
              </div>
            ) : (
              <>
                <dl className="mt-5 grid grid-cols-3 gap-3">
                  {[
                    { label: "মোট স্থান", value: `${bnNum(planPlaces.length)}টি` },
                    { label: "বিভাগ", value: `${bnNum(planGroups.length)}টি` },
                    {
                      label: `${origin.label} থেকে আনুমানিক যাতায়াত`,
                      value: `প্রায় ${formatHoursBn(planTravel.total)}`,
                    },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-2xl border border-zinc-200/70 bg-zinc-50/70 p-3.5 text-center dark:border-zinc-800 dark:bg-zinc-800/50"
                    >
                      <dd className="text-base font-black text-zinc-900 dark:text-zinc-100 sm:text-lg">
                        {stat.value}
                      </dd>
                      <dt className="mt-0.5 text-[10px] font-bold leading-snug text-zinc-500 dark:text-zinc-400">
                        {stat.label}
                      </dt>
                    </div>
                  ))}
                </dl>
                <p className="mt-2.5 text-[11px] font-semibold leading-relaxed text-zinc-400">
                  মোট সময়টি প্রতিটি স্থানে {origin.label} থেকে আলাদাভাবে যাওয়ার আনুমানিক সময়ের যোগফল — এক স্থান থেকে আরেক স্থানে যাওয়ার প্রকৃত রুটের সময় নয়।
                  {planTravel.unknown > 0 &&
                    ` ${bnNum(planTravel.unknown)}টি স্থানের সময়ের তথ্য না থাকায় হিসাবের বাইরে রাখা হয়েছে।`}
                </p>

                <div className="mt-5 space-y-5">
                  {planGroups.map((group) => (
                    <div key={group.divisionBn}>
                      <h4 className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wide text-orange-700 dark:text-orange-400">
                        <MapPin className="h-3.5 w-3.5" />
                        {group.divisionBn}
                        <span className="font-bold normal-case text-zinc-400">
                          ({bnNum(group.places.length)}টি)
                        </span>
                      </h4>
                      <ul className="mt-2.5 space-y-2.5">
                        {group.places.map((place, groupIndex) => {
                          const photo = TOURIST_PLACE_PHOTOS[place.id];
                          const hours = hoursFromOrigin(place);
                          return (
                            <li
                              key={place.id}
                              className="flex items-center gap-3 rounded-2xl border border-zinc-200/80 bg-zinc-50/70 p-3 dark:border-zinc-800 dark:bg-zinc-800/50"
                            >
                              <span className="relative block h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-orange-50 dark:bg-orange-950/30">
                                {photo ? (
                                  <Image
                                    src={photo.src}
                                    alt={place.nameBn}
                                    fill
                                    sizes="56px"
                                    className="object-cover"
                                  />
                                ) : (
                                  <span className="flex h-full w-full items-center justify-center text-orange-600/70 dark:text-orange-400/70">
                                    <MapPin className="h-5 w-5" />
                                  </span>
                                )}
                              </span>
                              <span className="min-w-0 flex-1">
                                <button
                                  onClick={() => {
                                    setPlannerOpen(false);
                                    openDetail(place.id);
                                  }}
                                  className="block max-w-full truncate text-left text-sm font-black text-zinc-900 hover:text-orange-700 dark:text-zinc-100 dark:hover:text-orange-400 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/60"
                                >
                                  {place.nameBn}
                                </button>
                                <span className="mt-0.5 block truncate text-[11px] font-semibold text-zinc-500 dark:text-zinc-400">
                                  {place.districtBn} জেলা
                                  {hours !== null &&
                                    ` • ${origin.label} থেকে আনুমানিক ${formatHoursBn(hours)}`}
                                </span>
                              </span>
                              <span className="no-print flex shrink-0 items-center gap-1">
                                <button
                                  onClick={() => movePlanItem(place.id, -1)}
                                  disabled={groupIndex === 0}
                                  aria-label={`${place.nameBn} উপরে তুলুন`}
                                  className="flex h-8 w-8 items-center justify-center rounded-lg text-zinc-500 transition-colors hover:bg-white hover:text-orange-700 disabled:cursor-not-allowed disabled:opacity-30 dark:text-zinc-400 dark:hover:bg-zinc-900 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/60"
                                >
                                  <ArrowUp className="h-4 w-4" />
                                </button>
                                <button
                                  onClick={() => movePlanItem(place.id, 1)}
                                  disabled={groupIndex === group.places.length - 1}
                                  aria-label={`${place.nameBn} নিচে নামান`}
                                  className="flex h-8 w-8 items-center justify-center rounded-lg text-zinc-500 transition-colors hover:bg-white hover:text-orange-700 disabled:cursor-not-allowed disabled:opacity-30 dark:text-zinc-400 dark:hover:bg-zinc-900 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/60"
                                >
                                  <ArrowDown className="h-4 w-4" />
                                </button>
                                <button
                                  onClick={() => togglePlan(place.id)}
                                  aria-label={`${place.nameBn} পরিকল্পনা থেকে সরান`}
                                  className="flex h-8 w-8 items-center justify-center rounded-lg text-zinc-500 transition-colors hover:bg-rose-50 hover:text-rose-700 dark:text-zinc-400 dark:hover:bg-rose-950/40 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/60"
                                >
                                  <Trash className="h-4 w-4" />
                                </button>
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="no-print mt-6 flex flex-wrap items-center gap-2 border-t border-zinc-100 pt-5 dark:border-zinc-800">
                  {favoritesNotInPlan.length > 0 && (
                    <button
                      onClick={addFavoritesToPlan}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-orange-200 bg-orange-50 px-4 py-2.5 text-xs font-black text-orange-800 transition-colors hover:bg-orange-100 dark:border-orange-900 dark:bg-orange-950/40 dark:text-orange-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/60"
                    >
                      <Heart className="h-4 w-4" />
                      পছন্দের থেকে যোগ করুন ({bnNum(favoritesNotInPlan.length)}টি)
                    </button>
                  )}
                  <button
                    onClick={sharePlan}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-orange-600 px-4 py-2.5 text-xs font-black text-white transition-colors hover:bg-orange-700 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/60"
                  >
                    {planLinkCopied ? <Check className="h-4 w-4" /> : <TouristCardIcon name="share-2" className="h-4 w-4" />}
                    {planLinkCopied ? "লিংক কপি হয়েছে" : "পরিকল্পনা শেয়ার করুন"}
                  </button>
                  <button
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-xs font-black text-zinc-700 transition-colors hover:border-orange-200 hover:text-orange-800 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/60"
                  >
                    <Printer className="h-4 w-4" />
                    প্রিন্ট করুন
                  </button>
                  <button
                    onClick={() => persistPlan([])}
                    className="ml-auto inline-flex items-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-black text-zinc-400 transition-colors hover:text-rose-700 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/60"
                  >
                    <Trash className="h-4 w-4" />
                    সব মুছুন
                  </button>
                </div>
              </>
            )}
          </div>
          {/* Print: only the plan panel, in plain light colours. */}
          <style>{`@media print {
            body * { visibility: hidden !important; }
            .ghure-plan-print, .ghure-plan-print * { visibility: visible !important; }
            .ghure-plan-print { position: fixed !important; inset: 0 auto auto 0 !important; width: 100% !important; max-height: none !important; overflow: visible !important; background: #fff !important; box-shadow: none !important; }
            .ghure-plan-print * { color: #111 !important; border-color: #ddd !important; background: transparent !important; box-shadow: none !important; }
            .ghure-plan-print .no-print { display: none !important; }
          }`}</style>
        </div>
      )}

      {/* Compare panel: two places side by side (stacked on mobile) */}
      {compareOpen && comparePlaces.length > 0 && (
        <div
          className="fixed inset-0 z-[60] flex items-end justify-center bg-zinc-950/50 backdrop-blur-sm sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="স্থান তুলনা"
          onClick={() => setCompareOpen(false)}
        >
          <div
            className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-t-[1.75rem] bg-white p-6 shadow-2xl dark:bg-zinc-900 sm:rounded-[1.75rem] sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="flex items-center gap-2 text-xl font-black tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-2xl">
                <Scale className="h-6 w-6 text-orange-600 dark:text-orange-400" />
                স্থান তুলনা
              </h3>
              <button
                onClick={() => setCompareOpen(false)}
                aria-label="তুলনা বন্ধ করুন"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-zinc-600 transition-colors hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/60"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {comparePlaces.map((place) => {
                const photo = TOURIST_PLACE_PHOTOS[place.id];
                const travel = TOURIST_TRAVEL_INFO[place.id];
                const rows: { label: string; value: string }[] = [
                  { label: "জেলা / বিভাগ", value: `${place.districtBn}, ${place.divisionBn}` },
                  { label: "ক্যাটাগরি", value: categoryLabel(place) },
                  { label: "ভ্রমণের সেরা সময়", value: place.bestTimeToVisitBn },
                  {
                    label: `${origin.label} থেকে যাতায়াত`,
                    value: origin.isDhaka
                      ? travel
                        ? travel.durationBn
                        : "তথ্য নেই"
                      : chipFor(place) ?? "তথ্য নেই",
                  },
                  { label: "প্রবেশ ফি", value: place.entryFeeBn },
                  {
                    label: origin.isDhaka ? "সহজ রুট" : "শেষ ধাপ",
                    value:
                      origin.isDhaka && travel ? travel.suggestedBn : place.howToReachBn,
                  },
                ];
                return (
                  <article
                    key={place.id}
                    className="overflow-hidden rounded-[1.5rem] border border-zinc-200/80 dark:border-zinc-800"
                  >
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-orange-50 dark:bg-orange-950/30">
                      {photo ? (
                        <Image
                          src={photo.src}
                          alt={place.nameBn}
                          fill
                          sizes="(max-width: 640px) 100vw, 420px"
                          className="object-cover"
                        />
                      ) : (
                        <span className="flex h-full w-full items-center justify-center text-orange-600/70 dark:text-orange-400/70">
                          <MapPin className="h-8 w-8" />
                        </span>
                      )}
                    </div>
                    <div className="p-5">
                      <h4 className="text-lg font-black leading-snug text-zinc-900 dark:text-zinc-100">
                        {place.nameBn}
                      </h4>
                      <p className="mt-0.5 text-xs font-medium text-zinc-400">{place.nameEn}</p>
                      <dl className="mt-4 space-y-3">
                        {rows.map((row) => (
                          <div
                            key={row.label}
                            className="border-b border-zinc-100 pb-3 last:border-b-0 last:pb-0 dark:border-zinc-800"
                          >
                            <dt className="text-[10px] font-black uppercase tracking-wide text-zinc-400">
                              {row.label}
                            </dt>
                            <dd className="mt-1 text-xs font-semibold leading-relaxed text-zinc-800 dark:text-zinc-200">
                              {row.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                      <div className="mt-4 flex flex-wrap items-center gap-2">
                        <button
                          onClick={() => {
                            setCompareOpen(false);
                            openDetail(place.id);
                          }}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-orange-600 px-4 py-2.5 text-xs font-black text-white transition-colors hover:bg-orange-700 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/60"
                        >
                          <Compass className="h-4 w-4" />
                          বিস্তারিত দেখুন
                        </button>
                        {renderPlanButton(place)}
                        <button
                          onClick={() => toggleCompare(place.id)}
                          aria-label={`${place.nameBn} তুলনা থেকে সরান`}
                          className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-black text-zinc-400 transition-colors hover:text-rose-700 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/60"
                        >
                          <Trash className="h-4 w-4" />
                          সরান
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
            {comparePlaces.length < 2 && (
              <p className="mt-4 text-center text-xs font-bold text-zinc-400">
                তুলনার জন্য আরেকটি স্থান বাছুন — কার্ডের তুলনা বোতামে চাপ দিন।
              </p>
            )}
          </div>
        </div>
      )}

      {/* Photo lightbox */}
      {lightboxPlace && TOURIST_PLACE_PHOTOS[lightboxPlace.id] && (
        <div
          className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-zinc-950/90 p-4 backdrop-blur-sm sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${lightboxPlace.nameBn}-এর ছবি`}
          onClick={() => setLightboxId(null)}
        >
          <button
            onClick={() => setLightboxId(null)}
            aria-label="ছবি বন্ধ করুন"
            autoFocus
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/80"
          >
            <X className="h-5 w-5" />
          </button>
          <figure
            className="w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] max-h-[78vh] w-full overflow-hidden rounded-2xl bg-zinc-900">
              <Image
                src={TOURIST_PLACE_PHOTOS[lightboxPlace.id].src}
                alt={lightboxPlace.nameBn}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
            <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-zinc-300">
              <span className="font-black text-white">{lightboxPlace.nameBn}</span>
              <span>
                ছবি: {TOURIST_PLACE_PHOTOS[lightboxPlace.id].credit} •{" "}
                {TOURIST_PLACE_PHOTOS[lightboxPlace.id].license} •{" "}
                <a
                  href={TOURIST_PLACE_PHOTOS[lightboxPlace.id].sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-dotted underline-offset-2 hover:text-orange-300"
                >
                  Wikimedia Commons
                </a>
              </span>
            </figcaption>
          </figure>
        </div>
      )}
    </div>
  );
}
