// components/DhakaLocalBusFinder.tsx - International Standard Dhaka City Bus Routes, Stoppages & Live Fare Engine
"use client";

import React, { useState, useMemo, useEffect, useRef } from "react";
import Link from "next/link";
import {
  Bus,
  MapPin,
  ArrowRight,
  ArrowLeftRight,
  Search,
  GraduationCap,
  X,
  ChevronDown,
  Info,
  Clock,
  Sparkles,
  CheckCircle2,
  Navigation,
  Compass,
  Filter,
  Copy,
  Check,
  ExternalLink,
  ShieldCheck,
  Timer,
  Ticket,
  Coins,
  Zap,
  PhoneCall,
  Share2,
  Route,
  ChevronRight,
  AlertCircle,
  HelpCircle,
  Train,
} from "lucide-react";
import { DHAKA_BUS_ROUTES, DHAKA_BUS_AREAS, LocalBus } from "@/lib/dhakaCityBusesData";
import { toBnDigit } from "@/lib/bangladeshDateHelper";
import { BusDetailsModal } from "@/components/BusDetailsModal";

interface DhakaLocalBusFinderProps {
  className?: string;
  defaultOrigin?: string;
  defaultDestination?: string;
}

const CATEGORY_CAPSULES = [
  { id: "all", label: "সকল বাস" },
  { id: "ac", label: "❄️ এসি বাস (AC)" },
  { id: "half_pass", label: "🎓 হাফ পাস বহাল" },
  { id: "seating", label: "⚡ সিটিং ও গেটলক" },
  { id: "metro", label: "🚇 মেট্রোরেল সংযোগ (MRT-6)" },
  { id: "eticket", label: "🎫 ই-টিকিটিং ও কাউন্টার" },
  { id: "mirpur", label: "📍 মিরপুর" },
  { id: "uttara", label: "📍 উত্তরা ও টঙ্গী" },
  { id: "mohammadpur", label: "📍 মোহাম্মদপুর ও ধানমন্ডি" },
  { id: "motijheel", label: "📍 মতিঝিল ও পুরান ঢাকা" },
  { id: "kuril", label: "📍 বাড্ডা, কুড়িল ও রামপুরা" },
  { id: "savar", label: "📍 গাবতলী ও সাভার" },
  { id: "jatrabari", label: "📍 সায়েদাবাদ ও যাত্রাবাড়ী" },
];

const POPULAR_INTERCHANGES = [
  "মিরপুর ১০",
  "ফার্মগেট",
  "মতিঝিল",
  "উত্তরা আজমপুর",
  "কুড়িল বিশ্বরোড",
  "মহাখালী",
  "শাহবাগ",
  "মোহাম্মদপুর",
  "গুলিস্তান",
  "নতুন বাজার",
  "ধানমন্ডি ২৭",
  "গাবতলী",
  "সাভার",
  "যাত্রাবাড়ী",
  "সায়েন্সল্যাব",
  "সায়েদাবাদ",
  "রামপুরা",
  "টঙ্গী",
  "চিটাগাং রোড",
];

const METRO_LINE_STATIONS = [
  "উত্তরা উত্তর (দিয়াবাড়ী)",
  "উত্তরা সেন্টার",
  "উত্তরা দক্ষিণ",
  "পল্লবী",
  "মিরপুর ১১",
  "মিরপুর ১০",
  "কাজীপাড়া",
  "শেওড়াপাড়া",
  "আগারগাঁও",
  "বিজয় সরণি",
  "ফার্মগেট",
  "কারওয়ান বাজার",
  "শাহবাগ",
  "ঢাকা বিশ্ববিদ্যালয়",
  "বাংলাদেশ সচিবালয়",
  "মতিঝিল",
  "কমলাপুর",
];

// Helper to calculate realistic stoppage-to-stoppage fare based on official BRTA fare rules
function calculateStopToStopFare(bus: LocalBus, fromStop: string, toStop: string): {
  fare: number;
  halfFare: number;
  stopsCount: number;
} {
  const stops = bus.stopsBn;
  const i = stops.findIndex(
    (s) => s.toLowerCase().includes(fromStop.toLowerCase()) || fromStop.toLowerCase().includes(s.toLowerCase())
  );
  const j = stops.findIndex(
    (s) => s.toLowerCase().includes(toStop.toLowerCase()) || toStop.toLowerCase().includes(s.toLowerCase())
  );

  const nums = bus.fareMinMaxBn.match(/\d+/g);
  let minFare = 10;
  let maxFare = 45;
  if (nums && nums.length >= 2) {
    minFare = parseInt(nums[0], 10);
    maxFare = parseInt(nums[1], 10);
  } else if (nums && nums.length === 1) {
    minFare = parseInt(nums[0], 10);
    maxFare = minFare;
  }

  if (i === -1 || j === -1 || i === j) {
    return { fare: minFare, halfFare: Math.max(10, Math.floor(minFare / 2)), stopsCount: 1 };
  }

  const diff = Math.abs(j - i);
  const totalStops = Math.max(1, stops.length - 1);
  const ratio = Math.min(1, diff / totalStops);

  let rawFare = minFare + ratio * (maxFare - minFare);
  let fare = Math.round(rawFare / 5) * 5;
  if (fare < minFare) fare = minFare;
  if (fare > maxFare) fare = maxFare;

  let halfFare = Math.max(10, Math.ceil(fare / 2 / 5) * 5);
  if (halfFare > fare) halfFare = fare;

  return { fare, halfFare, stopsCount: diff };
}

export function DhakaLocalBusFinder({
  className = "",
  defaultOrigin = "মিরপুর ১০",
  defaultDestination = "মতিঝিল",
}: DhakaLocalBusFinderProps) {
  // Origin & Destination state
  const [busOrigin, setBusOrigin] = useState(defaultOrigin);
  const [busDestination, setBusDestination] = useState(defaultDestination);
  const [busSearchQuery, setBusSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

  // Autocomplete search states
  const [originSearch, setOriginSearch] = useState(defaultOrigin);
  const [destSearch, setDestSearch] = useState(defaultDestination);
  const [isOriginOpen, setIsOriginOpen] = useState(false);
  const [isDestOpen, setIsDestOpen] = useState(false);

  const originRef = useRef<HTMLDivElement>(null);
  const destRef = useRef<HTMLDivElement>(null);

  // Selected Bus for Details
  const [activeBus, setActiveBus] = useState<LocalBus | null>(null);
  const [selectedBusForModal, setSelectedBusForModal] = useState<LocalBus | null>(null);
  const [copiedBusId, setCopiedBusId] = useState<string | null>(null);
  const [showBrtaGuide, setShowBrtaGuide] = useState<boolean>(false);

  // Stoppage-to-Stoppage Interactive Fare State
  const [calcBoardingStop, setCalcBoardingStop] = useState<string>("");
  const [calcDroppingStop, setCalcDroppingStop] = useState<string>("");

  // Close dropdowns on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (originRef.current && !originRef.current.contains(event.target as Node)) {
        setIsOriginOpen(false);
      }
      if (destRef.current && !destRef.current.contains(event.target as Node)) {
        setIsDestOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Filtered area suggestions for origin
  const originSuggestions = useMemo(() => {
    if (!originSearch.trim()) return DHAKA_BUS_AREAS.slice(0, 25);
    const q = originSearch.trim().toLowerCase();
    return DHAKA_BUS_AREAS.filter((area) => area.toLowerCase().includes(q)).slice(0, 30);
  }, [originSearch]);

  // Filtered area suggestions for destination
  const destSuggestions = useMemo(() => {
    if (!destSearch.trim()) return DHAKA_BUS_AREAS.slice(0, 25);
    const q = destSearch.trim().toLowerCase();
    return DHAKA_BUS_AREAS.filter((area) => area.toLowerCase().includes(q)).slice(0, 30);
  }, [destSearch]);

  // Whenever activeBus changes, initialize the calculation stops
  useEffect(() => {
    if (activeBus && activeBus.stopsBn.length > 0) {
      setCalcBoardingStop(activeBus.stopsBn[0]);
      setCalcDroppingStop(activeBus.stopsBn[activeBus.stopsBn.length - 1]);
    }
  }, [activeBus]);

  // Swap Origin and Destination
  const handleSwapStops = () => {
    const tempO = busOrigin;
    const tempD = busDestination;
    setBusOrigin(tempD);
    setBusDestination(tempO);
    setOriginSearch(tempD);
    setDestSearch(tempO);
    setActiveBus(null);
  };

  // Reset Filters
  const handleResetFilters = () => {
    setBusOrigin("");
    setBusDestination("");
    setOriginSearch("");
    setDestSearch("");
    setBusSearchQuery("");
    setCategoryFilter("all");
    setActiveBus(null);
  };

  // Copy Bus Details to Clipboard
  const handleCopyBusRoute = async (bus: LocalBus) => {
    const textToCopy = `🚌 ${bus.nameBn} (${bus.nameEn})\n📍 রুট: ${bus.originBn} ➔ ${bus.destinationBn}\n💰 বিআরটিএ ভাড়া: ${bus.fareMinMaxBn}\n🕒 সময়: ${bus.operatingHoursBn || "সকাল ০৫:৩০ – রাত ১১:০০"}\n🎓 হাফ পাস: ${bus.studentHalfPassBn || "হ্যাঁ (৫০% বহাল)"}\n🛑 সকল স্টপেজ:\n${bus.stopsBn.map((s, idx) => `${toBnDigit(idx + 1)}. ${s}`).join(" ➔ ")}\n\nতথ্যসূত্র: খুঁজে দেখো (https://khujedekho.xyz/transit-buses)`;

    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(textToCopy);
      }
      setCopiedBusId(bus.id);
      setTimeout(() => setCopiedBusId(null), 2500);
    } catch (e) {
      console.error("Failed to copy:", e);
    }
  };

  // WhatsApp share for bus route
  const handleWhatsAppShare = (bus: LocalBus) => {
    const text = encodeURIComponent(
      `🚌 *${bus.nameBn} (${bus.nameEn})*\n` +
      `📍 রুট: ${bus.originBn} ➔ ${bus.destinationBn}\n` +
      `💰 ভাড়া: ${bus.fareMinMaxBn}\n` +
      `🎓 হাফ পাস: ${bus.studentHalfPassBn || "হ্যাঁ (৫০%)"}\n` +
      `🛑 স্টপেজসমূহ: ${bus.stopsBn.slice(0, 10).join(" ➔ ")}...\n` +
      `বিস্তারিত রুট ও আনুমানিক ভাড়া দেখুন: https://khujedekho.xyz/transit-buses`
    );
    window.open(`https://api.whatsapp.com/send?text=${text}`, "_blank");
  };

  // Filter Matching Buses (125+ Real Dhaka Routes)
  const matchedBuses = useMemo(() => {
    let list = DHAKA_BUS_ROUTES;

    // 1. Category Filter
    if (categoryFilter === "ac") {
      list = list.filter((b) => b.serviceTypeBn.includes("AC") || b.serviceTypeBn.includes("শীতাতপ"));
    } else if (categoryFilter === "half_pass") {
      list = list.filter((b) => !b.studentHalfPassBn || b.studentHalfPassBn.includes("হ্যাঁ"));
    } else if (categoryFilter === "seating") {
      list = list.filter((b) => b.serviceTypeBn.includes("সিটিং") || b.serviceTypeBn.includes("গেটলক"));
    } else if (categoryFilter === "eticket") {
      list = list.filter((b) => (b.ticketingSystemBn || "").includes("ই-টিকিট") || (b.ticketingSystemBn || "").includes("কাউন্টার"));
    } else if (categoryFilter === "metro") {
      list = list.filter((b) =>
        b.stopsBn.some((s) =>
          [
            "মিরপুর ১২",
            "মিরপুর ১১",
            "মিরপুর ১০",
            "কাজীপাড়া",
            "শেওড়াপাড়া",
            "আগারগাঁও",
            "বিজয় সরণি",
            "ফার্মগেট",
            "কারওয়ান বাজার",
            "শাহবাগ",
            "মতিঝিল",
            "পল্লবী",
            "দিয়াবাড়ী",
          ].some((m) => s.includes(m))
        )
      );
    } else if (categoryFilter === "mirpur") {
      list = list.filter((b) => b.stopsBn.some((s) => s.includes("মিরপুর") || s.includes("কালশী") || s.includes("পল্লবী")));
    } else if (categoryFilter === "uttara") {
      list = list.filter((b) =>
        b.stopsBn.some((s) =>
          s.includes("উত্তরা") || s.includes("বিমানবন্দর") || s.includes("আব্দুল্লাহপুর") || s.includes("টঙ্গী") || s.includes("গাজীপুর")
        )
      );
    } else if (categoryFilter === "mohammadpur") {
      list = list.filter((b) =>
        b.stopsBn.some((s) =>
          s.includes("মোহাম্মদপুর") || s.includes("ধানমন্ডি") || s.includes("আসাদগেট") || s.includes("সায়েন্সল্যাব") || s.includes("বসিলা")
        )
      );
    } else if (categoryFilter === "motijheel") {
      list = list.filter((b) =>
        b.stopsBn.some((s) =>
          s.includes("মতিঝিল") || s.includes("সদরঘাট") || s.includes("গুলিস্তান") || s.includes("পল্টন") || s.includes("নয়াবাজার")
        )
      );
    } else if (categoryFilter === "kuril") {
      list = list.filter((b) =>
        b.stopsBn.some((s) =>
          s.includes("কুড়িল") || s.includes("বাড্ডা") || s.includes("রামপুরা") || s.includes("নতুন বাজার") || s.includes("নর্দা")
        )
      );
    } else if (categoryFilter === "savar") {
      list = list.filter((b) =>
        b.stopsBn.some((s) =>
          s.includes("সাভার") || s.includes("গাবতলী") || s.includes("হেমায়েতপুর") || s.includes("আমিনবাজার") || s.includes("নবীনগর")
        )
      );
    } else if (categoryFilter === "jatrabari") {
      list = list.filter((b) =>
        b.stopsBn.some((s) =>
          s.includes("যাত্রাবাড়ী") || s.includes("সায়েদাবাদ") || s.includes("সাইনবোর্ড") || s.includes("চিটাগাং রোড") || s.includes("শনির আখড়া")
        )
      );
    }

    // 2. Filter by Origin & Destination if chosen
    if (busOrigin && busDestination && busOrigin !== busDestination) {
      list = list.filter((b) => {
        const routeText = (b.routeViaBn + " " + b.stopsBn.join(" ")).toLowerCase();
        const hasFrom =
          b.stopsBn.some((s) => s.toLowerCase().includes(busOrigin.toLowerCase()) || busOrigin.toLowerCase().includes(s.toLowerCase())) ||
          routeText.includes(busOrigin.toLowerCase());
        const hasTo =
          b.stopsBn.some((s) => s.toLowerCase().includes(busDestination.toLowerCase()) || busDestination.toLowerCase().includes(s.toLowerCase())) ||
          routeText.includes(busDestination.toLowerCase());
        return hasFrom && hasTo;
      });
    } else if (busOrigin) {
      list = list.filter((b) => {
        const routeText = (b.routeViaBn + " " + b.stopsBn.join(" ")).toLowerCase();
        return (
          b.stopsBn.some((s) => s.toLowerCase().includes(busOrigin.toLowerCase()) || busOrigin.toLowerCase().includes(s.toLowerCase())) ||
          routeText.includes(busOrigin.toLowerCase())
        );
      });
    } else if (busDestination) {
      list = list.filter((b) => {
        const routeText = (b.routeViaBn + " " + b.stopsBn.join(" ")).toLowerCase();
        return (
          b.stopsBn.some((s) => s.toLowerCase().includes(busDestination.toLowerCase()) || busDestination.toLowerCase().includes(s.toLowerCase())) ||
          routeText.includes(busDestination.toLowerCase())
        );
      });
    }

    // 3. Filter by text search if user typed anything
    if (busSearchQuery.trim()) {
      const q = busSearchQuery.trim().toLowerCase();
      list = list.filter((b) => {
        const searchPool = (
          b.nameBn +
          " " +
          b.nameEn +
          " " +
          b.originBn +
          " " +
          b.destinationBn +
          " " +
          b.routeViaBn +
          " " +
          b.stopsBn.join(" ")
        ).toLowerCase();
        return searchPool.includes(q);
      });
    }

    return list;
  }, [categoryFilter, busOrigin, busDestination, busSearchQuery]);

  // Connecting Bus Calculation (When no direct bus is found between Origin and Destination)
  const connectingRouteSuggestions = useMemo(() => {
    if (!busOrigin || !busDestination || busOrigin === busDestination || matchedBuses.length > 0) {
      return null;
    }

    // Major transit hubs for interchange
    const majorHubs = ["ফার্মগেট", "শাহবাগ", "মিরপুর ১০", "মহাখালী", "পল্টন", "কুড়িল বিশ্বরোড", "আসাদগেট", "সায়েন্সল্যাব"];

    for (const hub of majorHubs) {
      const leg1Buses = DHAKA_BUS_ROUTES.filter((b) => {
        const txt = (b.routeViaBn + " " + b.stopsBn.join(" ")).toLowerCase();
        return (
          (b.stopsBn.some((s) => s.includes(busOrigin)) || txt.includes(busOrigin.toLowerCase())) &&
          (b.stopsBn.some((s) => s.includes(hub)) || txt.includes(hub.toLowerCase()))
        );
      });

      const leg2Buses = DHAKA_BUS_ROUTES.filter((b) => {
        const txt = (b.routeViaBn + " " + b.stopsBn.join(" ")).toLowerCase();
        return (
          (b.stopsBn.some((s) => s.includes(hub)) || txt.includes(hub.toLowerCase())) &&
          (b.stopsBn.some((s) => s.includes(busDestination)) || txt.includes(busDestination.toLowerCase()))
        );
      });

      if (leg1Buses.length > 0 && leg2Buses.length > 0) {
        return {
          hub,
          leg1: {
            from: busOrigin,
            to: hub,
            buses: leg1Buses.slice(0, 3),
          },
          leg2: {
            from: hub,
            to: busDestination,
            buses: leg2Buses.slice(0, 3),
          },
        };
      }
    }

    return null;
  }, [busOrigin, busDestination, matchedBuses.length]);

  // Active Live Fare between currently selected Boarding and Dropping stops
  const currentFareInfo = useMemo(() => {
    if (!activeBus) return null;
    const b = calcBoardingStop || activeBus.stopsBn[0] || activeBus.originBn;
    const d = calcDroppingStop || activeBus.stopsBn[activeBus.stopsBn.length - 1] || activeBus.destinationBn;
    return calculateStopToStopFare(activeBus, b, d);
  }, [activeBus, calcBoardingStop, calcDroppingStop]);

  return (
    <div className={`rounded-2xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 p-5 sm:p-6 space-y-5 shadow-xs ${className}`}>
      {/* 1. Header Bar: Identity, Live Counter & BRTA Verified Badge */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-100 dark:border-zinc-800 pb-4">
        <div className="flex items-start gap-3">
          <div className="h-11 w-11 rounded-xl bg-sky-600 text-white flex items-center justify-center shadow-xs shrink-0">
            <Bus className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-black text-base sm:text-lg text-zinc-900 dark:text-white tracking-tight">
                ঢাকা লোকাল বাস রুট ও বিআরটিএ ভাড়া
              </h3>
              <span className="text-[10px] font-bold bg-sky-50 text-sky-700 border border-sky-200/80 dark:bg-sky-950/60 dark:border-sky-800 dark:text-sky-300 px-2 py-0.5 rounded-full">
                {toBnDigit(DHAKA_BUS_ROUTES.length)}+ রুট
              </span>
              <span className="text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/80 dark:bg-emerald-950/60 dark:border-emerald-800 dark:text-emerald-300 px-2 py-0.5 rounded-full inline-flex items-center gap-1">
                <ShieldCheck className="h-3 w-3" />
                <span>সংগৃহীত রুট তালিকা</span>
              </span>
            </div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
              শুরু ও গন্তব্য স্টপেজ বেছে নিন — মুহূর্তেই সকল বাস, স্টপেজ ও দূরত্বভিত্তিক ভাড়া দেখুন
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setShowBrtaGuide(!showBrtaGuide)}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 dark:text-amber-300 bg-amber-50 hover:bg-amber-100 dark:bg-amber-950/40 dark:hover:bg-amber-950/70 border border-amber-200/80 dark:border-amber-800 px-3 py-1.5 rounded-xl transition-colors cursor-pointer"
          >
            <Coins className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
            <span>বিআরটিএ ভাড়া নীতিমালা {showBrtaGuide ? "▲" : "▼"}</span>
          </button>
          <a
            href="tel:16107"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-700 dark:text-zinc-200 bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 px-3 py-1.5 rounded-xl transition-colors"
            title="বিআরটিএ কেন্দ্রীয় হেল্পলাইন"
          >
            <PhoneCall className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
            <span>১৬১০৭</span>
          </a>
        </div>
      </div>

      {/* 1.5. Expandable Official BRTA Fare Chart Card */}
      {showBrtaGuide && (
        <div className="rounded-2xl border border-amber-200/80 dark:border-amber-900/60 bg-amber-50/50 dark:bg-amber-950/20 p-4 space-y-3 animate-in fade-in duration-200">
          <div className="flex items-center justify-between border-b border-amber-200/60 dark:border-amber-800/50 pb-2">
            <h4 className="text-xs sm:text-sm font-black text-amber-900 dark:text-amber-300 flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-amber-600 dark:text-amber-400" />
              <span>ঢাকা মহানগর বিআরটিএ অফিশিয়াল বাস ভাড়া চার্ট</span>
            </h4>
            <span className="text-[10px] font-mono text-zinc-500">সরকারি প্রজ্ঞাপন</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 space-y-1">
              <span className="text-zinc-500 font-bold block">সর্বনিম্ন ভাড়া</span>
              <strong className="text-zinc-900 dark:text-white text-base font-black">১০ টাকা (বড় বাস)</strong>
              <p className="text-[11px] text-zinc-500">মিনিবাসে সর্বনিম্ন ৮ টাকা</p>
            </div>
            <div className="p-3 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 space-y-1">
              <span className="text-zinc-500 font-bold block">প্রতি কিমি ভাড়া</span>
              <strong className="text-emerald-700 dark:text-emerald-400 text-base font-black">২.৭০ টাকা / কিমি</strong>
              <p className="text-[11px] text-zinc-500">ঢাকা/চট্টগ্রাম মহানগরে ২২ সেপ্টেম্বর ২০২৬ থেকে কার্যকর (মিনিবাস ২.৬০)</p>
            </div>
            <div className="p-3 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 space-y-1">
              <span className="text-zinc-500 font-bold block">শিক্ষার্থী হাফ পাস</span>
              <strong className="text-amber-700 dark:text-amber-400 text-base font-black">৫০% ছাড় বহাল</strong>
              <p className="text-[11px] text-zinc-500">সকাল ৭টা–রাত ৮টা, কর্মদিবসে, ছবিসহ আইডি কার্ড সাপেক্ষে (সিটি সার্ভিস)</p>
            </div>
            <div className="p-3 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 space-y-1">
              <span className="text-zinc-500 font-bold block">অভিযোগ হেল্পলাইন</span>
              <strong className="text-sky-700 dark:text-sky-400 text-base font-black">১৬১০৭ (টোল ফ্রি)</strong>
              <p className="text-[11px] text-zinc-500">জরুরি সহায়তা: ৯৯৯</p>
            </div>
          </div>
        </div>
      )}

      {/* 2. Executive Search & Route Autocomplete Selectors */}
      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-3">
        {/* Origin Autocomplete Input */}
        <div ref={originRef} className="relative">
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50/70 dark:bg-zinc-800/50 p-3 focus-within:border-emerald-500 focus-within:bg-white dark:focus-within:bg-zinc-900 transition-all">
            <div className="flex items-center justify-between text-[11px] font-bold text-emerald-700 dark:text-emerald-400 mb-1">
              <span className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 shrink-0" />
                <span>কোথা থেকে উঠবেন:</span>
              </span>
              {busOrigin && (
                <button
                  type="button"
                  onClick={() => {
                    setBusOrigin("");
                    setOriginSearch("");
                    setActiveBus(null);
                  }}
                  className="text-zinc-400 hover:text-zinc-700 dark:hover:text-white cursor-pointer"
                >
                  ✕
                </button>
              )}
            </div>
            <input
              type="text"
              value={originSearch}
              onChange={(e) => {
                setOriginSearch(e.target.value);
                setBusOrigin(e.target.value);
                setIsOriginOpen(true);
                setActiveBus(null);
              }}
              onFocus={() => setIsOriginOpen(true)}
              placeholder="স্টপেজ বা এলাকা লিখুন (যেমন: মিরপুর ১০, ফার্মগেট)..."
              className="w-full bg-transparent text-xs sm:text-sm font-bold text-zinc-900 dark:text-white focus:outline-none placeholder-zinc-400"
            />
          </div>

          {/* Autocomplete Suggestions Dropdown */}
          {isOriginOpen && originSuggestions.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-1 z-30 max-h-56 overflow-y-auto rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 shadow-lg p-1.5 space-y-0.5">
              {originSuggestions.map((area) => (
                <button
                  key={`orig-${area}`}
                  type="button"
                  onClick={() => {
                    setBusOrigin(area);
                    setOriginSearch(area);
                    setIsOriginOpen(false);
                    setActiveBus(null);
                  }}
                  className={`w-full text-left px-3 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer flex items-center justify-between ${
                    busOrigin === area
                      ? "bg-emerald-600 text-white"
                      : "text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span>{area}</span>
                  </span>
                  <span className="text-[10px] opacity-60">স্টপেজ</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* 1-Click Direction Swap Button */}
        <button
          type="button"
          onClick={handleSwapStops}
          title="দিক অদল-বদল করুন"
          className="mx-auto h-10 w-10 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-200 hover:bg-sky-50 hover:text-sky-600 hover:border-sky-300 transition-all flex items-center justify-center cursor-pointer"
        >
          <ArrowLeftRight className="h-4 w-4" />
        </button>

        {/* Destination Autocomplete Input */}
        <div ref={destRef} className="relative">
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50/70 dark:bg-zinc-800/50 p-3 focus-within:border-rose-500 focus-within:bg-white dark:focus-within:bg-zinc-900 transition-all">
            <div className="flex items-center justify-between text-[11px] font-bold text-rose-600 dark:text-rose-400 mb-1">
              <span className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 shrink-0" />
                <span>কোথায় যাবেন:</span>
              </span>
              {busDestination && (
                <button
                  type="button"
                  onClick={() => {
                    setBusDestination("");
                    setDestSearch("");
                    setActiveBus(null);
                  }}
                  className="text-zinc-400 hover:text-zinc-700 dark:hover:text-white cursor-pointer"
                >
                  ✕
                </button>
              )}
            </div>
            <input
              type="text"
              value={destSearch}
              onChange={(e) => {
                setDestSearch(e.target.value);
                setBusDestination(e.target.value);
                setIsDestOpen(true);
                setActiveBus(null);
              }}
              onFocus={() => setIsDestOpen(true)}
              placeholder="গন্তব্য স্টপেজ লিখুন (যেমন: মতিঝিল, উত্তরা)..."
              className="w-full bg-transparent text-xs sm:text-sm font-bold text-zinc-900 dark:text-white focus:outline-none placeholder-zinc-400"
            />
          </div>

          {/* Autocomplete Suggestions Dropdown */}
          {isDestOpen && destSuggestions.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-1 z-30 max-h-56 overflow-y-auto rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 shadow-lg p-1.5 space-y-0.5">
              {destSuggestions.map((area) => (
                <button
                  key={`dest-${area}`}
                  type="button"
                  onClick={() => {
                    setBusDestination(area);
                    setDestSearch(area);
                    setIsDestOpen(false);
                    setActiveBus(null);
                  }}
                  className={`w-full text-left px-3 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer flex items-center justify-between ${
                    busDestination === area
                      ? "bg-rose-600 text-white"
                      : "text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 text-rose-500 shrink-0" />
                    <span>{area}</span>
                  </span>
                  <span className="text-[10px] opacity-60">গন্তব্য</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* 3. Popular Interchanges & Quick Hub Chips */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-[11px] text-zinc-500">
          <span className="font-bold">জনপ্রিয় স্টপেজ (ক্লিক করে বেছে নিন):</span>
          <span className="text-[10px] text-zinc-400 font-mono">১৯টি প্রধান মোড়</span>
        </div>
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs">
          {POPULAR_INTERCHANGES.map((area) => {
            const isSelected = busOrigin === area || busDestination === area;
            return (
              <button
                key={area}
                type="button"
                onClick={() => {
                  if (!busOrigin || busOrigin === area) {
                    setBusOrigin(area);
                    setOriginSearch(area);
                  } else {
                    setBusDestination(area);
                    setDestSearch(area);
                  }
                  setActiveBus(null);
                }}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-bold whitespace-nowrap transition-colors cursor-pointer ${
                  isSelected
                    ? "bg-sky-600 text-white shadow-xs"
                    : "bg-zinc-100 hover:bg-zinc-200 text-zinc-700 dark:bg-zinc-800 dark:hover:bg-zinc-700 dark:text-zinc-300"
                }`}
              >
                {area}
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. Text Search Bar */}
      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
        <input
          type="text"
          placeholder="বাসের নাম বা রুট খুঁজুন (যেমন: শিকড়, প্রজাপতি, রাইদা, বিকাশ, অনাবিল, বিহঙ্গ)..."
          value={busSearchQuery}
          onChange={(e) => {
            setBusSearchQuery(e.target.value);
            setActiveBus(null);
          }}
          className="w-full pl-10 pr-9 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50/70 dark:bg-zinc-800/50 text-xs font-semibold text-zinc-900 dark:text-white placeholder-zinc-400 focus:outline-none focus:border-sky-500 focus:bg-white dark:focus:bg-zinc-900"
        />
        {busSearchQuery && (
          <button
            type="button"
            onClick={() => setBusSearchQuery("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700 dark:hover:text-white text-xs font-bold cursor-pointer"
          >
            ✕
          </button>
        )}
      </div>

      {/* 5. Category Filter Capsules */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        {CATEGORY_CAPSULES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => {
              setCategoryFilter(cat.id);
              setActiveBus(null);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
              categoryFilter === cat.id
                ? "bg-sky-600 text-white shadow-xs"
                : "bg-zinc-100 hover:bg-zinc-200 text-zinc-700 dark:bg-zinc-800 dark:hover:bg-zinc-700 dark:text-zinc-300"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* 6. Active Filter & Route Matching Results Counter Bar */}
      <div className="flex items-center justify-between text-xs pt-2 border-t border-zinc-100 dark:border-zinc-800">
        <span className="font-bold text-zinc-700 dark:text-zinc-300 flex items-center gap-2 flex-wrap">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          <span>
            {matchedBuses.length > 0
              ? `মোট ${toBnDigit(matchedBuses.length)}টি সরাসরি বাস পাওয়া গেছে`
              : "কোনো সরাসরি বাস পাওয়া যায়নি"}
          </span>
          {(busOrigin || busDestination || busSearchQuery || categoryFilter !== "all") && (
            <span className="text-zinc-500 font-mono text-[11px]">
              ({busOrigin || "সকল এলাকা"} ➔ {busDestination || "সকল গন্তব্য"})
            </span>
          )}
        </span>

        {(busOrigin || busDestination || busSearchQuery || categoryFilter !== "all") && (
          <button
            type="button"
            onClick={handleResetFilters}
            className="text-xs font-bold text-rose-600 hover:underline cursor-pointer"
          >
            ফিল্টার রিসেট ✕
          </button>
        )}
      </div>

      {/* 6.5. SMART CONNECTING BUS TRANSFER ENGINE (When no direct bus is found) */}
      {connectingRouteSuggestions && (
        <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-b from-indigo-950/40 to-zinc-950 border border-indigo-500/40 space-y-3 shadow-lg">
          <div className="flex items-center gap-2">
            <Route className="h-4 w-4 text-indigo-400" />
            <h4 className="text-sm font-black text-indigo-200">
              স্মার্ট কানেক্টিং বাস গাইড ({busOrigin} থেকে {busDestination})
            </h4>
          </div>
          <p className="text-xs text-zinc-300">
            এই দুই প্রান্তের মধ্যে সরাসরি কোনো বাস নেই। আপনি <strong className="text-amber-300 font-bold">{connectingRouteSuggestions.hub}</strong> মোড়ে ১টি ইন্টারচেঞ্জে সহজে পৌঁছাতে পারেন:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            {/* Leg 1 */}
            <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 space-y-2">
              <div className="flex items-center justify-between text-emerald-400 font-black">
                <span>১ম অংশ: {connectingRouteSuggestions.leg1.from} ➔ {connectingRouteSuggestions.leg1.to}</span>
                <span className="text-[10px] bg-emerald-950 text-emerald-300 px-2 py-0.5 rounded">ধাপ ১</span>
              </div>
              <div className="space-y-1">
                <span className="text-[11px] text-zinc-400">প্রস্তাবিত বাসসমূহ:</span>
                <div className="flex flex-wrap gap-1.5">
                  {connectingRouteSuggestions.leg1.buses.map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setActiveBus(b)}
                      className="px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-sky-600 text-white text-[11px] font-bold border border-zinc-700 cursor-pointer"
                    >
                      {b.nameBn} ({b.fareMinMaxBn})
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Leg 2 */}
            <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 space-y-2">
              <div className="flex items-center justify-between text-rose-400 font-black">
                <span>২য় অংশ: {connectingRouteSuggestions.leg2.from} ➔ {connectingRouteSuggestions.leg2.to}</span>
                <span className="text-[10px] bg-rose-950 text-rose-300 px-2 py-0.5 rounded">ধাপ ২</span>
              </div>
              <div className="space-y-1">
                <span className="text-[11px] text-zinc-400">প্রস্তাবিত বাসসমূহ:</span>
                <div className="flex flex-wrap gap-1.5">
                  {connectingRouteSuggestions.leg2.buses.map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setActiveBus(b)}
                      className="px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-sky-600 text-white text-[11px] font-bold border border-zinc-700 cursor-pointer"
                    >
                      {b.nameBn} ({b.fareMinMaxBn})
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 7. ALL BUS CAPSULES CLOUD (HIDDEN PER USER REQUEST) */}
      {false && matchedBuses.length > 0 && (
        <div className="rounded-2xl bg-zinc-950 border border-zinc-800 p-4 space-y-2.5 shadow-md">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs">
            <span className="font-black text-white flex items-center gap-1.5 flex-wrap">
              <Bus className="h-4 w-4 text-sky-400" />
              <span>
                {busOrigin && busDestination
                  ? `${busOrigin} ➔ ${busDestination} রুটের সরাসরি বাসসমূহ:`
                  : "ঢাকার সকল চলমান বাস তালিকা (বিস্তারিত ও স্টপেজ টু স্টপেজ ভাড়া দেখতে বাসের ওপর ক্লিক করুন):"}
              </span>
              <span className="text-[10px] font-mono bg-sky-500/20 text-sky-300 border border-sky-400/30 px-2 py-0.5 rounded-full font-black">
                {toBnDigit(matchedBuses.length)}টি
              </span>
            </span>
            <span className="text-[11px] text-sky-400 font-bold">
              👉 যেকোনো বাসে ক্লিক করুন
            </span>
          </div>

          <div className="flex flex-wrap gap-2 pt-1 max-h-64 overflow-y-auto pr-1">
            {matchedBuses.map((bus) => {
              const isSelected = activeBus?.id === bus.id;
              return (
                <button
                  key={`capsule-${bus.id}`}
                  type="button"
                  onClick={() => {
                    if (activeBus?.id === bus.id) {
                      setActiveBus(null);
                    } else {
                      setActiveBus(bus);
                    }
                  }}
                  className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer shadow-xs hover:scale-102 active:scale-95 ${
                    isSelected
                      ? "bg-sky-600 text-white ring-2 ring-sky-400 shadow-md scale-102"
                      : "bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-800 hover:border-sky-500/60"
                  }`}
                  title={`${bus.nameBn} (${bus.nameEn}) - স্টপেজ টু স্টপেজ ভাড়া ও রুট টাইমলাইন দেখতে ক্লিক করুন`}
                >
                  <span className={`h-2.5 w-2.5 rounded-full ${bus.colorClass ? bus.colorClass.split(" ")[0] : "bg-sky-500"} shrink-0`} />
                  <span>{bus.nameBn}</span>
                  <span className={`text-[10px] font-mono font-bold px-1.5 py-0.2 rounded-md ${
                    isSelected ? "bg-white/20 text-white" : "bg-zinc-800 text-sky-300"
                  }`}>
                    {bus.fareMinMaxBn}
                  </span>
                  {bus.serviceTypeBn.includes("AC") || bus.serviceTypeBn.includes("শীতাতপ") ? (
                    <span className="text-[9px] px-1 rounded bg-cyan-400 text-cyan-950 font-black">
                      AC
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* 8. ACTIVE BUS DETAIL CARD & INTERACTIVE STOPPAGE-TO-STOPPAGE FARE CALCULATOR */}
      <div className="space-y-3 pt-1">
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-black text-zinc-300 uppercase tracking-wider flex items-center gap-1.5">
            <Compass className="h-4 w-4 text-sky-400" />
            <span>বাস নির্দেশিকা, স্টপেজ ও আনুমানিক ভাড়া ক্যালকুলেটর</span>
          </h4>
          {activeBus && (
            <button
              type="button"
              onClick={() => setActiveBus(null)}
              className="text-xs font-bold text-rose-400 hover:text-rose-300 hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>কার্ড বন্ধ করুন</span>
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {!activeBus ? (
          <div className="p-6 rounded-2xl border border-dashed border-zinc-800 bg-zinc-950/50 text-center space-y-2">
            <div className="h-11 w-11 mx-auto rounded-2xl bg-sky-500/10 text-sky-400 border border-sky-500/20 flex items-center justify-center shadow-xs">
              <Bus className="h-6 w-6" />
            </div>
            <h5 className="text-sm font-black text-white">
              উপরে যেকোনো বাসের নামের ওপর ক্লিক করুন
            </h5>
            <p className="text-xs text-zinc-400 max-w-md mx-auto leading-relaxed">
              বাসের ওপর ক্লিক করলেই তার পূর্ণ রুট, প্রতিটি স্টপেজের অবস্থান, মেট্রোরেল সংযোগ এবং স্টপেজ টু স্টপেজ বিআরটিএ ভাড়া হিসাব দেখতে পাবেন।
            </p>
          </div>
        ) : (
          <div className="rounded-3xl border border-sky-500/60 bg-zinc-950 p-5 sm:p-6 shadow-2xl space-y-5 relative overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-sky-400 via-indigo-400 to-emerald-400" />

            {/* Header: Bus Identity, Route Corridor & Actions */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-800 pb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className={`h-2.5 w-2.5 rounded-full ${activeBus.colorClass ? activeBus.colorClass.split(" ")[0] : "bg-sky-500"} shrink-0 animate-ping`} />
                  <h3 className="text-lg sm:text-xl font-black text-white">
                    {activeBus.nameBn}
                  </h3>
                  <span className="text-xs font-bold text-zinc-400">
                    ({activeBus.nameEn})
                  </span>
                  <span className="text-[10px] font-black px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                    {activeBus.serviceTypeBn}
                  </span>
                </div>
                <p className="text-xs text-zinc-400 flex items-center gap-2 flex-wrap font-medium">
                  <span className="text-emerald-400 font-bold">📍 {activeBus.originBn}</span>
                  <ArrowRight className="h-3 w-3 text-zinc-500" />
                  <span className="text-rose-400 font-bold">🏁 {activeBus.destinationBn}</span>
                </p>
              </div>

              {/* Action Buttons: Fares, Popup, WhatsApp, Copy */}
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-mono font-black bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 px-3.5 py-1.5 rounded-xl shadow-xs">
                  ভাড়া: {activeBus.fareMinMaxBn}
                </span>

                <button
                  type="button"
                  onClick={() => handleWhatsAppShare(activeBus)}
                  className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black flex items-center gap-1 shadow-md shadow-emerald-600/30 transition-all cursor-pointer active:scale-95"
                  title="হোয়াটসঅ্যাপে রুট শেয়ার করুন"
                >
                  <Share2 className="h-3.5 w-3.5" />
                  <span>শেয়ার</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedBusForModal(activeBus)}
                  className="px-3 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-black flex items-center gap-1 shadow-md shadow-sky-600/30 transition-all cursor-pointer active:scale-95"
                >
                  <span>পূর্ণাঙ্গ ভিউ</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </button>

                <button
                  type="button"
                  onClick={() => handleCopyBusRoute(activeBus)}
                  className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-700 transition-colors cursor-pointer"
                  title="রুট কপি করুন"
                >
                  {copiedBusId === activeBus.id ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setActiveBus(null)}
                  className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white border border-zinc-700 cursor-pointer"
                  title="বন্ধ করুন"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Telemetry Details Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 space-y-0.5">
                <span className="text-[10px] text-zinc-400 font-bold flex items-center gap-1">
                  <Clock className="h-3 w-3 text-sky-400" />
                  <span>চলাচলের সময়:</span>
                </span>
                <strong className="text-white text-xs font-bold block">
                  {activeBus.operatingHoursBn || "সকাল ০৫:৩০ – রাত ১১:০০"}
                </strong>
              </div>

              <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 space-y-0.5">
                <span className="text-[10px] text-zinc-400 font-bold flex items-center gap-1">
                  <Timer className="h-3 w-3 text-amber-400" />
                  <span>ট্রিপ ব্যবধান:</span>
                </span>
                <strong className="text-white text-xs font-bold block">
                  {activeBus.frequencyBn || "প্রতি ৫-৭ মিনিট"}
                </strong>
              </div>

              <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 space-y-0.5">
                <span className="text-[10px] text-zinc-400 font-bold flex items-center gap-1">
                  <GraduationCap className="h-3 w-3 text-emerald-400" />
                  <span>শিক্ষার্থী হাফ পাস:</span>
                </span>
                <strong className="text-emerald-300 text-xs font-bold block">
                  {activeBus.studentHalfPassBn || "হ্যাঁ (৫০% বহাল)"}
                </strong>
              </div>

              <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 space-y-0.5">
                <span className="text-[10px] text-zinc-400 font-bold flex items-center gap-1">
                  <Ticket className="h-3 w-3 text-purple-400" />
                  <span>টিকিট ব্যবস্থা:</span>
                </span>
                <strong className="text-white text-xs font-bold block">
                  {activeBus.ticketingSystemBn || "কাউন্টার ও ই-টিকিট"}
                </strong>
              </div>
            </div>

            {/* Stoppage-to-Stoppage Interactive Live Fare Calculator Box */}
            {currentFareInfo && (
              <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-950/50 via-sky-950/50 to-indigo-950/50 border border-emerald-500/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-lg">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap text-xs">
                    <span className="font-black text-white">আনুমানিক স্টপেজ ভাড়া:</span>
                    <strong className="text-emerald-300 font-black">{calcBoardingStop || activeBus.stopsBn[0]}</strong>
                    <span className="text-zinc-500">➔</span>
                    <strong className="text-rose-300 font-black">{calcDroppingStop || activeBus.stopsBn[activeBus.stopsBn.length - 1]}</strong>
                    <span className="text-[11px] font-mono text-zinc-400 bg-white/5 px-2 py-0.5 rounded-md">
                      {toBnDigit(currentFareInfo.stopsCount)}টি স্টপ ব্যবধান
                    </span>
                  </div>
                  <p className="text-[11px] text-zinc-400">
                    নিচের যেকোনো স্টপেজে ক্লিক করে শুরু বা শেষ স্টপ পরিবর্তন করুন
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <div className="px-3.5 py-1.5 rounded-xl bg-emerald-600 text-white text-sm font-black font-mono shadow-md shadow-emerald-600/30">
                    সাধারণ ভাড়া: {toBnDigit(currentFareInfo.fare)} ৳
                  </div>
                  <div className="px-3 py-1.5 rounded-xl bg-amber-500/20 text-amber-300 text-xs font-black border border-amber-500/30">
                    🎓 হাফ: {toBnDigit(currentFareInfo.halfFare)} ৳
                  </div>
                </div>
              </div>
            )}

            {/* Clickable Stoppage Pills Line with Metro transfer icons */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-zinc-400">
                <span className="font-bold flex items-center gap-1.5 text-white">
                  <Navigation className="h-3.5 w-3.5 text-sky-400" />
                  <span>সকল স্টপেজ টাইমলাইন ({toBnDigit(activeBus.stopsBn.length)}টি স্টপেজ):</span>
                </span>
                <span className="text-[11px] text-zinc-500 font-mono">শুরু থেকে গন্তব্য</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-zinc-900 border border-zinc-800 flex flex-wrap gap-2 max-h-64 overflow-y-auto">
                {activeBus.stopsBn.map((stop, sIdx) => {
                  const bStop = calcBoardingStop || activeBus.stopsBn[0];
                  const dStop = calcDroppingStop || activeBus.stopsBn[activeBus.stopsBn.length - 1];
                  const isBoarding = stop === bStop;
                  const isDropping = stop === dStop;

                  const isMetro = METRO_LINE_STATIONS.some((m) => stop.includes(m) || m.includes(stop));
                  const fareToThisStop = calculateStopToStopFare(activeBus, bStop, stop);

                  return (
                    <button
                      key={`stop-${activeBus.id}-${sIdx}`}
                      type="button"
                      onClick={() => {
                        const bIdx = activeBus.stopsBn.indexOf(bStop);
                        if (stop === bStop) {
                          // clicked on current boarding
                        } else if (sIdx > bIdx) {
                          setCalcDroppingStop(stop);
                        } else {
                          setCalcBoardingStop(stop);
                        }
                      }}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer shadow-xs hover:scale-103 active:scale-95 ${
                        isBoarding
                          ? "bg-emerald-600 text-white ring-2 ring-emerald-400 shadow-md font-black"
                          : isDropping
                          ? "bg-rose-600 text-white ring-2 ring-rose-400 shadow-md font-black"
                          : "bg-zinc-950 text-zinc-300 border border-zinc-800 hover:border-sky-500/60 hover:text-white"
                      }`}
                      title={`${bStop} থেকে ${stop} পর্যন্ত ভাড়া: ${toBnDigit(fareToThisStop.fare)} টাকা`}
                    >
                      <span className={`text-[9px] font-mono font-black rounded-md px-1.5 py-0.2 ${
                        isBoarding || isDropping ? "bg-white/20 text-white" : "bg-zinc-800 text-zinc-400"
                      }`}>
                        {toBnDigit(sIdx + 1)}
                      </span>
                      <span>{stop}</span>
                      {isMetro && (
                        <span className="text-[9px] px-1 py-0.2 rounded bg-purple-500/30 text-purple-300 border border-purple-500/40" title="মেট্রোরেল স্টেশন সংযোগ">
                          🚇 MRT
                        </span>
                      )}
                      {isBoarding && <span className="text-[9px] bg-white text-emerald-900 px-1.5 rounded-md font-black">উঠা</span>}
                      {isDropping && <span className="text-[9px] bg-white text-rose-900 px-1.5 rounded-md font-black">নামা</span>}
                      {!isBoarding && !isDropping && (
                        <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/60 px-1.5 py-0.2 rounded-md">
                          {toBnDigit(fareToThisStop.fare)}৳
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bus Specialty & Route Landmark Note */}
            {activeBus.specialtyBn && (
              <div className="p-3.5 rounded-xl bg-sky-950/40 border border-sky-500/30 flex items-start gap-2.5 text-xs text-zinc-300">
                <Info className="h-4 w-4 shrink-0 text-sky-400 mt-0.5" />
                <span className="leading-relaxed">
                  <strong className="text-sky-300">রুট ও ল্যান্ডমার্ক বিবরণ:</strong> {activeBus.specialtyBn}
                </span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* 9. Floating Full Details Modal */}
      <BusDetailsModal
        bus={selectedBusForModal}
        onClose={() => setSelectedBusForModal(null)}
        userOrigin={busOrigin}
        userDestination={busDestination}
      />
    </div>
  );
}