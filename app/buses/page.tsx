// app/buses/page.tsx - Bangladesh Intercity Express Bus Timetable, Highway Live Radar & Tolls Hub
"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";
import {
  BANGLADESH_LIVE_BUS_TRIPS,
  BANGLADESH_DISTRICTS,
  BangladeshDistrict,
  calculateLiveBusState,
  BusLiveTrip,
  CalculatedBusLiveState,
  BusTripDirection,
} from "@/lib/busLiveScheduleData";
import { BusOperatorLogo } from "@/components/BusOperatorLogo";
import { bangladeshTollFacilities } from "@/lib/bridgeTollsData";
import { TOLL_PLAZAS_LIVE } from "@/lib/expresswayTollLive";
import {
  ALL_DISTRICTS_BUS_SERVICES,
  findDistrictBusService,
  DistrictBusScheduleInfo,
  DistrictBusCompany,
} from "@/lib/districtBusCompaniesData";
import { TOP_TOURIST_TRAVEL_PLACES } from "@/lib/travelDestinationsBusData";
import { DhakaLocalBusFinder } from "@/components/DhakaLocalBusFinder";
import { BdTicketsLiveHub } from "@/components/BdTicketsLiveHub";
import {
  ArrowLeft,
  ArrowLeftRight,
  Bus,
  Search,
  MapPin,
  ArrowRight,
  Clock,
  ExternalLink,
  Phone,
  Ticket,
  Building,
  Radio,
  Gauge,
  FileText,
  X,
  ChevronRight,
  Coins,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Navigation,
  SlidersHorizontal,
  LayoutList,
  LayoutGrid,
  RefreshCw,
  AlertCircle,
  Calendar,
  Compass,
  Coffee,
  Route,
  Milestone,
} from "lucide-react";

const POPULAR_DISTRICT_CHIPS = [
  { id: "coxs-bazar", nameBn: "কক্সবাজার", nameEn: "Cox's Bazar" },
  { id: "sylhet", nameBn: "সিলেট", nameEn: "Sylhet" },
  { id: "chattogram", nameBn: "চট্টগ্রাম", nameEn: "Chattogram" },
  { id: "rajshahi", nameBn: "রাজশাহী", nameEn: "Rajshahi" },
  { id: "rangpur", nameBn: "রংপুর", nameEn: "Rangpur" },
  { id: "khulna", nameBn: "খুলনা", nameEn: "Khulna" },
  { id: "barishal", nameBn: "বরিশাল", nameEn: "Barishal" },
  { id: "bogura", nameBn: "বগুড়া", nameEn: "Bogura" },
  { id: "dinajpur", nameBn: "দিনাজপুর", nameEn: "Dinajpur" },
  { id: "kushtia", nameBn: "কুষ্টিয়া", nameEn: "Kushtia" },
  { id: "cumilla", nameBn: "কুমিল্লা", nameEn: "Cumilla" },
  { id: "feni", nameBn: "ফেনী", nameEn: "Feni" },
  { id: "tangail", nameBn: "টাঙ্গাইল", nameEn: "Tangail" },
  { id: "mymensingh", nameBn: "ময়মনসিংহ", nameEn: "Mymensingh" },
  { id: "panchagarh", nameBn: "পঞ্চগড়", nameEn: "Panchagarh" },
  { id: "sunamganj", nameBn: "সুনামগঞ্জ", nameEn: "Sunamganj" },
  { id: "gopalganj", nameBn: "গোপালগঞ্জ", nameEn: "Gopalganj" },
  { id: "bandarban", nameBn: "বান্দরবান", nameEn: "Bandarban" },
  { id: "rangamati", nameBn: "রাঙ্গামাটি", nameEn: "Rangamati" },
  { id: "khagrachhari", nameBn: "খাগড়াছড়ি", nameEn: "Khagrachhari" },
  { id: "faridpur", nameBn: "ফরিদপুর", nameEn: "Faridpur" },
  { id: "gazipur", nameBn: "গাজীপুর", nameEn: "Gazipur" },
  { id: "moulvibazar", nameBn: "মৌলভীবাজার", nameEn: "Moulvibazar" },
  { id: "habiganj", nameBn: "হবিগঞ্জ", nameEn: "Habiganj" },
  { id: "benapole", nameBn: "বেনাপোল", nameEn: "Benapole" },
  { id: "kuakata", nameBn: "কুয়াকাটা", nameEn: "Kuakata" },
];

export default function BusRoutesPage() {
  const { lang } = useLanguage();

  // Primary active tab (defaults to bdtickets; live_tracking, travel_places, all_districts, tolls, terminals_fares, dhaka_local)
  const [activeTab, setActiveTab] = useState<
    "bdtickets" | "live_tracking" | "travel_places" | "all_districts" | "dhaka_local" | "tolls" | "terminals_fares"
  >("bdtickets");

  // Direction Filter: "all" | "UP" (Dhaka to Districts) | "DOWN" (Districts to Dhaka)
  const [directionFilter, setDirectionFilter] = useState<"all" | "UP" | "DOWN">("all");

  // Schedule Mode: "window" (Rolling Live window around current time) | "24h" (Full 24-Hour Master Timetable)
  const [scheduleMode, setScheduleMode] = useState<"window" | "24h">("window");

  // View Mode: Grid Cards (Card-First Highway Journey & Boarding Pass View) vs Table
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");

  // Operator / Company Filter (Like Airline filter in flights page)
  const [selectedOperatorFilter, setSelectedOperatorFilter] = useState<string>("all");

  // Destination / District Filter
  const [selectedCityFilter, setSelectedCityFilter] = useState<string>("all");

  // Time Slot Filter (for 24h mode)
  const [timeSlot, setTimeSlot] = useState<"all" | "morning" | "afternoon" | "evening" | "night">("all");

  // Search Input
  const [search, setSearch] = useState("");

  // Route Planner State (From ➔ To) with instant autocomplete
  const [fromCity, setFromCity] = useState<string>("");
  const [toCity, setToCity] = useState<string>("");
  const [isFromOpen, setIsFromOpen] = useState<boolean>(false);
  const [isToOpen, setIsToOpen] = useState<boolean>(false);

  // Dedicated District Bus Schedule Search State
  const [selectedDistrictSchedule, setSelectedDistrictSchedule] = useState<string>("");
  const [selectedDivisionTab, setSelectedDivisionTab] = useState<string>("all");
  const [districtSearchQuery, setDistrictSearchQuery] = useState<string>("");

  const BUS_DIVISIONS = [
    { id: "all", nameBn: "সকল ৬৪ জেলা", nameEn: "All 64 Districts" },
    { id: "ঢাকা", nameBn: "ঢাকা বিভাগ", nameEn: "Dhaka" },
    { id: "চট্টগ্রাম", nameBn: "চট্টগ্রাম বিভাগ", nameEn: "Chattogram" },
    { id: "রাজশাহী", nameBn: "রাজশাহী বিভাগ", nameEn: "Rajshahi" },
    { id: "খুলনা", nameBn: "খুলনা বিভাগ", nameEn: "Khulna" },
    { id: "বরিশাল", nameBn: "বরিশাল বিভাগ", nameEn: "Barishal" },
    { id: "সিলেট", nameBn: "সিলেট বিভাগ", nameEn: "Sylhet" },
    { id: "রংপুর", nameBn: "রংপুর বিভাগ", nameEn: "Rangpur" },
    { id: "ময়মনসিংহ", nameBn: "ময়মনসিংহ বিভাগ", nameEn: "Mymensingh" },
  ];

  const districtListForDivision = useMemo(() => {
    if (selectedDivisionTab === "all") return ALL_DISTRICTS_BUS_SERVICES;
    return ALL_DISTRICTS_BUS_SERVICES.filter((d) => d.divisionBn.includes(selectedDivisionTab));
  }, [selectedDivisionTab]);

  const filteredDistrictsForTab = useMemo(() => {
    let list = ALL_DISTRICTS_BUS_SERVICES;
    if (selectedDivisionTab !== "all") {
      list = list.filter((d) => d.divisionBn.includes(selectedDivisionTab));
    }
    if (districtSearchQuery.trim()) {
      const q = districtSearchQuery.trim().toLowerCase();
      list = list.filter(
        (d) =>
          d.districtNameBn.toLowerCase().includes(q) ||
          d.districtNameEn.toLowerCase().includes(q) ||
          d.popularBoardingDhaka.toLowerCase().includes(q) ||
          d.companies.some((c) => c.nameBn.toLowerCase().includes(q) || c.nameEn.toLowerCase().includes(q))
      );
    }
    return list;
  }, [selectedDivisionTab, districtSearchQuery]);

  // Matched District Bus Service Info (4 companies with Morning, Afternoon, Evening, Night schedules)
  const activeDistrictScheduleInfo = useMemo(() => {
    if (selectedDistrictSchedule) {
      const match = findDistrictBusService(selectedDistrictSchedule);
      if (match) return match;
    }
    if (search.trim()) {
      const match = findDistrictBusService(search.trim());
      if (match) return match;
    }
    if (selectedCityFilter && selectedCityFilter !== "all") {
      const match = findDistrictBusService(selectedCityFilter);
      if (match) return match;
    }
    if (toCity.trim()) {
      const match = findDistrictBusService(toCity.trim());
      if (match) return match;
    }
    if (fromCity.trim()) {
      const match = findDistrictBusService(fromCity.trim());
      if (match) return match;
    }
    return undefined;
  }, [selectedDistrictSchedule, search, selectedCityFilter, toCity, fromCity]);

  // Hourly Departure & Highway Live Radar Filter
  const [hourlyFilter, setHourlyFilter] = useState<string>("all");

  // Selected Bus for interactive Live Radar Details Modal
  const [selectedBusForModal, setSelectedBusForModal] = useState<{
    trip: BusLiveTrip;
    liveState: CalculatedBusLiveState;
  } | null>(null);

  // Auto-refresh countdown (15s) and BST Clock
  const [currentTimeStr, setCurrentTimeStr] = useState<string>("");
  const [lastRefreshedTime, setLastRefreshedTime] = useState<string>("");
  const [autoRefreshSecs, setAutoRefreshSecs] = useState<number>(15);

  // Tolls & Expressway State
  const [tollSubTab, setTollSubTab] = useState<"toll-live" | "rate-chart">("toll-live");
  const [selectedFacilityId, setSelectedFacilityId] = useState<string>("padma-bridge");
  const activeFacility =
    bangladeshTollFacilities.find((f) => f.id === selectedFacilityId) ||
    bangladeshTollFacilities[0];

  // URL Tab Sync
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const tab = params.get("tab");
      if (tab === "live_tracking" || tab === "radar" || tab === "live") {
        setActiveTab("live_tracking");
      } else if (tab === "tolls" || tab === "toll") {
        setActiveTab("tolls");
      } else if (tab === "terminals" || tab === "fares" || tab === "student_fares") {
        setActiveTab("terminals_fares");
      } else if (tab === "dhaka_local" || tab === "dhaka" || tab === "local" || tab === "dhakabus") {
        setActiveTab("dhaka_local");
      } else if (tab === "districts" || tab === "all_districts") {
        setActiveTab("all_districts");
      } else if (tab === "travel" || tab === "travel_places") {
        setActiveTab("travel_places");
      } else {
        setActiveTab("bdtickets");
      }
    }
  }, []);

  // Live BST Clock & 15-second Auto Refresh
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const bstStr = now.toLocaleTimeString("en-US", {
        timeZone: "Asia/Dhaka",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      });
      setCurrentTimeStr(bstStr);
    };

    updateTime();
    setLastRefreshedTime(
      new Date().toLocaleTimeString("en-US", {
        timeZone: "Asia/Dhaka",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      })
    );

    const interval = setInterval(() => {
      updateTime();
      setAutoRefreshSecs((prev) => {
        if (prev <= 1) {
          setLastRefreshedTime(
            new Date().toLocaleTimeString("en-US", {
              timeZone: "Asia/Dhaka",
              hour: "2-digit",
              minute: "2-digit",
              hour12: true,
            })
          );
          return 15;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Manual Refresh Handler
  const handleManualRefresh = useCallback(() => {
    setLastRefreshedTime(
      new Date().toLocaleTimeString("en-US", {
        timeZone: "Asia/Dhaka",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      })
    );
    setAutoRefreshSecs(15);
  }, []);

  // Compute live state for each bus trip
  const busTripsWithLiveState = useMemo(() => {
    const now = new Date();
    return BANGLADESH_LIVE_BUS_TRIPS.map((trip) => {
      const liveState = calculateLiveBusState(trip, now);
      return {
        trip,
        liveState,
      };
    });
  }, [currentTimeStr]);

  // Distinct Operators / Companies for quick filter chips (Like Airlines in flights page)
  const operatorList = useMemo(() => {
    const map = new Map<
      string,
      { operatorCode: string; operatorBn: string; operatorEn: string; count: number }
    >();

    busTripsWithLiveState.forEach(({ trip }) => {
      const key = trip.operatorCode;
      const existing = map.get(key);
      if (existing) {
        existing.count += 1;
      } else {
        map.set(key, {
          operatorCode: trip.operatorCode,
          operatorBn: trip.operatorBn,
          operatorEn: trip.operatorEn,
          count: 1,
        });
      }
    });

    return Array.from(map.values()).sort((a, b) => b.count - a.count);
  }, [busTripsWithLiveState]);

  // Distinct Destinations for quick pills
  const destinationList = useMemo(() => {
    const set = new Set<string>();
    BANGLADESH_LIVE_BUS_TRIPS.forEach((b) => {
      set.add(b.destinationCityBn);
      set.add(b.originCityBn);
    });
    set.delete("ঢাকা");
    return Array.from(set);
  }, []);

  // KPI Metrics Calculation
  const stats = useMemo(() => {
    const total = busTripsWithLiveState.length;
    const activeCruising = busTripsWithLiveState.filter(
      (b) => b.liveState.status === "DEPARTED" || b.liveState.status === "REST_STOP"
    ).length;
    const boardingOrTerminal = busTripsWithLiveState.filter(
      (b) => b.liveState.status === "BOARDING" || b.liveState.status === "SCHEDULED"
    ).length;
    const onTimeCount = busTripsWithLiveState.filter(
      (b) => b.liveState.status !== "ARRIVED" || b.liveState.progressPercent > 0
    ).length;
    const onTimeRate = total > 0 ? Math.round((onTimeCount / total) * 100) : 98;
    return { total, activeCruising, boardingOrTerminal, onTimeRate };
  }, [busTripsWithLiveState]);

  // Autocomplete filtering for "From" (কোথা থেকে)
  const filteredFromDistricts = useMemo(() => {
    if (!fromCity.trim()) return BANGLADESH_DISTRICTS;
    const q = fromCity.toLowerCase().trim();
    return BANGLADESH_DISTRICTS.filter(
      (d) =>
        d.nameBn.toLowerCase().includes(q) ||
        d.nameEn.toLowerCase().includes(q) ||
        d.divisionBn.toLowerCase().includes(q) ||
        d.terminalsBn?.some((t) => t.toLowerCase().includes(q))
    );
  }, [fromCity]);

  // Autocomplete filtering for "To" (কোথায় যাবেন)
  const filteredToDistricts = useMemo(() => {
    if (!toCity.trim()) return BANGLADESH_DISTRICTS;
    const q = toCity.toLowerCase().trim();
    return BANGLADESH_DISTRICTS.filter(
      (d) =>
        d.nameBn.toLowerCase().includes(q) ||
        d.nameEn.toLowerCase().includes(q) ||
        d.divisionBn.toLowerCase().includes(q) ||
        d.terminalsBn?.some((t) => t.toLowerCase().includes(q))
    );
  }, [toCity]);

  // Swap From & To Handler
  const handleSwapRoute = useCallback(() => {
    setFromCity(toCity);
    setToCity(fromCity);
  }, [fromCity, toCity]);

  // Filtered bus trips based on direction, route (From ➔ To), operator, hourly departure, search
  const filteredTrips = useMemo(() => {
    return busTripsWithLiveState.filter(({ trip, liveState }) => {
      // 1. Route Filter: From City (কোথা থেকে)
      if (fromCity.trim()) {
        const f = fromCity.trim().toLowerCase();
        const matchOrigin =
          trip.originCityBn.toLowerCase().includes(f) ||
          trip.originCityEn.toLowerCase().includes(f) ||
          trip.originTerminalBn.toLowerCase().includes(f) ||
          trip.originTerminalEn.toLowerCase().includes(f);
        if (!matchOrigin) return false;
      }

      // 2. Route Filter: To City (কোথায় যাবেন)
      if (toCity.trim()) {
        const t = toCity.trim().toLowerCase();
        const matchDest =
          trip.destinationCityBn.toLowerCase().includes(t) ||
          trip.destinationCityEn.toLowerCase().includes(t) ||
          trip.destinationTerminalBn.toLowerCase().includes(t) ||
          trip.destinationTerminalEn.toLowerCase().includes(t) ||
          trip.checkpoints.some((c) => c.nameBn.toLowerCase().includes(t) || c.nameEn.toLowerCase().includes(t));
        if (!matchDest) return false;
      }

      // 3. Direction Filter (UP = Dhaka to District, DOWN = District to Dhaka)
      if (directionFilter !== "all" && trip.direction !== directionFilter) return false;

      // 4. Operator / Company Filter
      if (selectedOperatorFilter !== "all" && trip.operatorCode !== selectedOperatorFilter)
        return false;

      // 5. Destination / City Quick Filter (from pills)
      if (
        selectedCityFilter !== "all" &&
        trip.destinationCityBn !== selectedCityFilter &&
        trip.originCityBn !== selectedCityFilter
      ) {
        return false;
      }

      // 6. Hourly Filter (e.g. "live_now", "7", "8", "9", "20" (8 PM), "21" (9 PM), etc.)
      if (hourlyFilter === "live_now") {
        if (liveState.status !== "DEPARTED" && liveState.status !== "BOARDING" && liveState.status !== "REST_STOP") {
          return false;
        }
      } else if (hourlyFilter !== "all") {
        const targetHour = parseInt(hourlyFilter, 10);
        if (!isNaN(targetHour)) {
          if (trip.departureHour24 !== targetHour) return false;
        }
      }

      // 7. Time Slot Filter (when 24h mode)
      if (scheduleMode === "24h" && timeSlot !== "all") {
        const h = trip.departureHour24;
        if (timeSlot === "morning" && (h < 6 || h >= 12)) return false;
        if (timeSlot === "afternoon" && (h < 12 || h >= 18)) return false;
        if (timeSlot === "evening" && (h < 18 || h >= 24)) return false;
        if (timeSlot === "night" && (h < 0 || h >= 6)) return false;
      }

      // 8. Search Filter
      if (search.trim()) {
        const q = search.toLowerCase();
        const match =
          trip.coachNumber.toLowerCase().includes(q) ||
          trip.operatorBn.toLowerCase().includes(q) ||
          trip.operatorEn.toLowerCase().includes(q) ||
          trip.originCityBn.toLowerCase().includes(q) ||
          trip.originCityEn.toLowerCase().includes(q) ||
          trip.destinationCityBn.toLowerCase().includes(q) ||
          trip.destinationCityEn.toLowerCase().includes(q) ||
          trip.originTerminalBn.toLowerCase().includes(q) ||
          trip.destinationTerminalBn.toLowerCase().includes(q) ||
          trip.vehicleModel.toLowerCase().includes(q) ||
          trip.regPlateNumber.toLowerCase().includes(q) ||
          trip.scheduledDepartureTime.toLowerCase().includes(q) ||
          trip.fareBn.includes(q) ||
          trip.corridorNameBn.toLowerCase().includes(q) ||
          liveState.currentLocationBn.toLowerCase().includes(q);
        if (!match) return false;
      }

      return true;
    });
  }, [
    busTripsWithLiveState,
    fromCity,
    toCity,
    directionFilter,
    selectedOperatorFilter,
    selectedCityFilter,
    hourlyFilter,
    scheduleMode,
    timeSlot,
    search,
  ]);

  // Chronologically sorted trips (Departure Time sort)
  const sortedTrips = useMemo(() => {
    return [...filteredTrips].sort((a, b) => {
      if (hourlyFilter === "live_now") {
        const score = (status: string) => (status === "DEPARTED" ? 3 : status === "REST_STOP" ? 2 : status === "BOARDING" ? 1 : 0);
        return score(b.liveState.status) - score(a.liveState.status);
      }
      const timeA = a.trip.departureHour24 * 60 + a.trip.departureMinute;
      const timeB = b.trip.departureHour24 * 60 + b.trip.departureMinute;
      return timeA - timeB;
    });
  }, [filteredTrips, hourlyFilter]);

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 py-8 px-4 sm:px-6 lg:px-8 space-y-8 font-sans">
      {/* ========================================================================= */}
      {/* 0. LIVE SCROLLING STREAM TICKER: HIGHWAY EXPRESS BUS TRANSIT              */}
      {/* ========================================================================= */}
      <section className="border-b border-emerald-800/60 bg-gradient-to-r from-emerald-950 via-teal-950 to-slate-950 text-emerald-100 text-[11px] overflow-hidden py-2 shadow-inner -mx-4 sm:-mx-6 lg:-mx-8 -mt-8 mb-4">
        <div className="mx-auto max-w-7xl px-4 flex items-center gap-3">
          <div className="flex items-center gap-2 shrink-0 bg-emerald-900/80 border border-emerald-700/60 rounded-lg px-2.5 py-1 shadow-xs">
            <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-ping shrink-0" />
            <span className="font-black text-white uppercase tracking-wider text-[10px] whitespace-nowrap">
              লাইভ ফিড
            </span>
            <span className="text-emerald-500 hidden sm:inline">•</span>
            <span className="text-emerald-200 font-bold hidden sm:inline whitespace-nowrap">
              আন্তঃজেলা ও এক্সপ্রেস বাস ট্রানজিট
            </span>
          </div>

          <div className="overflow-hidden flex-1 relative">
            <div className="animate-live-ticker flex items-center gap-3 whitespace-nowrap text-xs font-semibold py-0.5">
              {[
                { route: "মহাখালী ⇄ চট্টগ্রাম / কক্সবাজার", status: "কাউন্টার ও ট্রাফিক স্বাভাবিক", headway: "প্রতি ২০ মিনিট", color: "bg-emerald-500/20 text-emerald-300" },
                { route: "ঢাকা-চট্টগ্রাম এক্সপ্রেসওয়ে", status: "মেঘনা ও গোমতী টোল প্লাজা ক্লিয়ার", headway: "নিরবচ্ছিন্ন", color: "bg-emerald-500/20 text-emerald-300" },
                { route: "পদ্মা সেতু করিডোর (সায়েদাবাদ ⇄ খুলনা/বরিশাল)", status: "টোল প্লাজা স্বাভাবিক", headway: "কোনো জট নেই", color: "bg-teal-500/20 text-teal-300" },
                { route: "বঙ্গবন্ধু সেতু (গাবতলী ⇄ উত্তরবঙ্গ)", status: "ফাস্টট্র্যাক ও নগদ লেন সচল", headway: "স্বাভাবিক চলাচল", color: "bg-emerald-500/20 text-emerald-300" },
                { route: "বিআরটিএ কিলোমিটার প্রতি সরকারি ভাড়া", status: "দূরপাল্লা ২.১৫ ৳ • নন-এসি চেয়ার", headway: "অফিসিয়াল রেট", color: "bg-amber-500/20 text-amber-300" },
                { route: "অনলাইন বাস টিকিট (সহজ / বিডিটিকেটস)", status: "সকল প্রধান অপারেটরের টিকিট উপলব্ধ", headway: "২৪/৭ খোলা", color: "bg-cyan-500/20 text-cyan-300" },
                { route: "ট্যুরিস্ট রুট (সেন্টমার্টিন / কক্সবাজার)", status: "গ্রিন লাইন, সেন্টমার্টিন ও হানিফ স্লিপার", headway: "সন্ধ্যা ৭:৩০ - ১১:৩০", color: "bg-purple-500/20 text-purple-300" },
                { route: "বিআরটিএ যাত্রী হেল্পলাইন", status: "১৬১০৭ • অভিযোগ ও তথ্য সেবা", headway: "টোল-ফ্রি", color: "bg-emerald-500/20 text-emerald-300" },
                { route: "হাইওয়ে পুলিশ জরুরি হটলাইন", status: "৯৯৯ / ০১৩২০-১৮২০৫৫ (২৪ ঘণ্টা)", headway: "জরুরি সেবা", color: "bg-rose-500/20 text-rose-300" },
                // Duplicate for seamless infinite loop
                { route: "মহাখালী ⇄ চট্টগ্রাম / কক্সবাজার", status: "কাউন্টার ও ট্রাফিক স্বাভাবিক", headway: "প্রতি ২০ মিনিট", color: "bg-emerald-500/20 text-emerald-300" },
                { route: "ঢাকা-চট্টগ্রাম এক্সপ্রেসওয়ে", status: "মেঘনা ও গোমতী টোল প্লাজা ক্লিয়ার", headway: "নিরবচ্ছিন্ন", color: "bg-emerald-500/20 text-emerald-300" },
                { route: "পদ্মা সেতু করিডোর (সায়েদাবাদ ⇄ খুলনা/বরিশাল)", status: "টোল প্লাজা স্বাভাবিক", headway: "কোনো জট নেই", color: "bg-teal-500/20 text-teal-300" },
                { route: "বঙ্গবন্ধু সেতু (গাবতলী ⇄ উত্তরবঙ্গ)", status: "ফাস্টট্র্যাক ও নগদ লেন সচল", headway: "স্বাভাবিক চলাচল", color: "bg-emerald-500/20 text-emerald-300" },
                { route: "বিআরটিএ কিলোমিটার প্রতি সরকারি ভাড়া", status: "দূরপাল্লা ২.১৫ ৳ • নন-এসি চেয়ার", headway: "অফিসিয়াল রেট", color: "bg-amber-500/20 text-amber-300" },
                { route: "অনলাইন বাস টিকিট (সহজ / বিডিটিকেটস)", status: "সকল প্রধান অপারেটরের টিকিট উপলব্ধ", headway: "২৪/৭ খোলা", color: "bg-cyan-500/20 text-cyan-300" },
                { route: "ট্যুরিস্ট রুট (সেন্টমার্টিন / কক্সবাজার)", status: "গ্রিন লাইন, সেন্টমার্টিন ও হানিফ স্লিপার", headway: "সন্ধ্যা ৭:৩০ - ১১:৩০", color: "bg-purple-500/20 text-purple-300" },
                { route: "বিআরটিএ যাত্রী হেল্পলাইন", status: "১৬১০৭ • অভিযোগ ও তথ্য সেবা", headway: "টোল-ফ্রি", color: "bg-emerald-500/20 text-emerald-300" },
                { route: "হাইওয়ে পুলিশ জরুরি হটলাইন", status: "৯৯৯ / ০১৩২০-১৮২০৫৫ (২৪ ঘণ্টা)", headway: "জরুরি সেবা", color: "bg-rose-500/20 text-rose-300" },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-1.5 shrink-0 px-2.5 py-1 rounded-lg bg-emerald-950/80 border border-emerald-800/80 shadow-xs">
                  <span className="text-zinc-200 font-bold">{item.route}:</span>
                  <span className="text-emerald-300 font-medium text-[11px]">{item.status}</span>
                  <span className="text-emerald-600">•</span>
                  <span className={`text-[10px] font-black px-1.5 py-0.2 rounded ${item.color}`}>
                    {item.headway}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 1. TOP BREADCRUMB & LIVE BST TIME BAR */}
      <div className="mx-auto max-w-7xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 hover:underline transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{lang === "bn" ? "খুঁজে দেখো হোমে ফিরুন" : "Back to Home"}</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto">
          {/* Live BST Clock Badge */}
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 dark:bg-emerald-950/80 px-3.5 py-1 text-xs font-bold text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800 shadow-2xs">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
            <span>
              {lang === "bn"
                ? `বাংলাদেশ সময়: ${currentTimeStr || "লাইভ"} (BST)`
                : `Bangladesh Time: ${currentTimeStr || "LIVE"} (BST)`}
            </span>
          </div>

          {/* Auto Refresh Countdown */}
          <div className="inline-flex items-center gap-1.5 rounded-full bg-zinc-100 dark:bg-zinc-850 px-3 py-1 text-xs font-semibold text-zinc-600 dark:text-zinc-300">
            <Clock className="h-3 w-3 text-emerald-600" />
            <span>
              {lang === "bn"
                ? `স্বয়ংক্রিয় রিফ্রেশ: ${autoRefreshSecs}s`
                : `Auto Refresh: ${autoRefreshSecs}s`}
            </span>
          </div>

          {/* Manual Refresh Button */}
          <button
            onClick={handleManualRefresh}
            className="inline-flex items-center gap-1.5 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 px-3 py-1 text-xs font-bold text-zinc-700 dark:text-zinc-200 hover:border-emerald-400 hover:text-emerald-600 transition-colors shadow-2xs cursor-pointer"
            title="লাইভ বাস শিডিউল এখনই রিফ্রেশ করুন"
          >
            <RefreshCw className="h-3.5 w-3.5 text-emerald-600" />
            <span>
              {lang === "bn"
                ? `রিফ্রেশ (${lastRefreshedTime || "এখন"})`
                : `Refresh (${lastRefreshedTime || "Now"})`}
            </span>
          </button>
        </div>
      </div>

      {/* 2. HERO BANNER: HIGHWAY EXPRESSWAY CORRIDOR & LIVE TRANSIT TRACKER */}
      <div className="mx-auto max-w-7xl rounded-3xl bg-gradient-to-br from-stone-950 via-zinc-900 to-emerald-950 text-white p-6 sm:p-10 shadow-2xl relative overflow-hidden border border-emerald-500/25 hover:border-emerald-500/45 transition-all duration-500">
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-400 via-amber-300 to-transparent animate-beam-shimmer pointer-events-none" />
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none animate-aurora-glow" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none animate-pulse-subtle" />

        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 border border-emerald-400/30 px-3.5 py-1 text-xs font-black text-emerald-300 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
              <span>
                {lang === "bn"
                  ? "বাংলাদেশ দূরপাল্লার এক্সপ্রেস বাস হাব (LIVE HIGHWAY)"
                  : "Bangladesh Express Highway Bus Hub (LIVE)"}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
              {lang === "bn" ? (
                <>
                  জাতীয় এক্সপ্রেস বাস নেটওয়ার্ক <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-teal-200 to-amber-300">
                    মহাসড়ক জার্নি ও লাইভ বাস শিডিউল
                  </span>
                </>
              ) : (
                <>
                  National Express Bus Network <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-teal-200 to-amber-300">
                    Live Highway Departures & Telemetry
                  </span>
                </>
              )}
            </h1>

            <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed max-w-xl">
              {lang === "bn"
                ? "গ্রিন লাইন, হানিফ, সোহাগ, শ্যামলী, এনা, সেন্টমার্টিন ও দেশ ট্রাভেলস সহ সকল প্রধান অপারেটরের আপ (ঢাকা ➔ জেলা) ও ডাউন (জেলা ➔ ঢাকা) ট্রিপের লাইভ ট্র্যাকিং, হাইওয়ে স্পিডোমিটার, টোল ও বিরতি পয়েন্ট।"
                : "Real-time rolling departures, highway waypoints, speed telemetry, bridge tolls, and verified supervisor contacts for all major long-route coach operators across Bangladesh."}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-2 text-xs font-bold text-emerald-200">
              <span className="bg-emerald-900/40 px-3 py-1 rounded-full border border-emerald-500/30 backdrop-blur-xs flex items-center gap-1.5">
                <Route className="h-3.5 w-3.5 text-amber-300" />
                <span>{lang === "bn" ? "আপ ও ডাউন উভয় রুট লাইভ" : "Up & Down Bidirectional Routes"}</span>
              </span>
              <span className="bg-emerald-900/40 px-3 py-1 rounded-full border border-emerald-500/30 backdrop-blur-xs flex items-center gap-1.5">
                <Gauge className="h-3.5 w-3.5 text-emerald-300" />
                <span>{lang === "bn" ? "হাইওয়ে স্পিডোমিটার ও চেকপয়েন্ট" : "Highway Speed & Waypoints"}</span>
              </span>
              <span className="bg-emerald-900/40 px-3 py-1 rounded-full border border-emerald-500/30 backdrop-blur-xs flex items-center gap-1.5">
                <Coffee className="h-3.5 w-3.5 text-amber-300" />
                <span>{lang === "bn" ? "রেস্টস্টপ বিরতি ও টোল ট্র্যাকার" : "Rest Stops & Toll Plazas"}</span>
              </span>
            </div>
          </div>

          {/* HIGHWAY TRANSIT CORRIDOR VISUALIZER (DISTINCT HIGHWAY ROADWAY DESIGN) */}
          <div className="w-full lg:w-96 shrink-0 rounded-2xl bg-stone-900/90 border border-emerald-500/30 p-4 shadow-xl backdrop-blur-md space-y-3.5">
            {/* Highway Corridor Header */}
            <div className="flex items-center justify-between text-xs border-b border-stone-800 pb-2">
              <div className="flex items-center gap-2">
                <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
                <span className="font-mono font-black text-emerald-300 tracking-wider uppercase text-[11px]">
                  EXPRESSWAY CORRIDOR • LIVE
                </span>
              </div>
              <span className="text-[10px] font-mono text-amber-300 bg-amber-500/20 px-2 py-0.5 rounded-full border border-amber-500/30 font-bold">
                গতিসীমা: ৮০ কিমি/ঘ
              </span>
            </div>

            {/* Highway Road Simulation Box */}
            <div className="relative rounded-xl bg-zinc-950 p-3.5 border border-zinc-800 overflow-hidden space-y-2">
              {/* Road Waypoint Mileposts */}
              <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400">
                <span className="flex items-center gap-1 text-emerald-400 font-bold">
                  <span>🏢 ঢাকা</span>
                  <span className="text-[9px] text-zinc-500">(০ কিমি)</span>
                </span>
                <span className="text-amber-400 flex items-center gap-1">
                  <span>☕ বিরতি</span>
                  <span className="text-[9px] text-zinc-500">(হাইওয়ে ইন)</span>
                </span>
                <span className="flex items-center gap-1 text-rose-400 font-bold">
                  <span>🏁 গন্তব্য</span>
                  <span className="text-[9px] text-zinc-500">(টার্মিনাল)</span>
                </span>
              </div>

              {/* Road Asphalt Track with Moving Highway Coaches */}
              <div className="relative h-16 rounded-lg bg-stone-900 border border-stone-700 flex flex-col justify-between px-3 py-1.5 overflow-hidden shadow-inner">
                {/* Lane 1: UP Road (Dhaka -> Districts) */}
                <div className="flex items-center justify-between relative z-10">
                  <div className="flex items-center gap-1.5 animate-bus-cruise">
                    <span className="text-sm">🚌</span>
                    <span className="text-[9px] font-mono font-black text-emerald-300 bg-stone-950/90 px-1.5 py-0.5 rounded border border-emerald-500/40">
                      GL-101 • ৮২ কিমি/ঘ
                    </span>
                  </div>
                  <span className="text-[8px] font-mono text-emerald-400/70 font-bold">আপ লেন ➔</span>
                </div>

                {/* Road Divider Strip (Dashed Amber Highway Markings) */}
                <div className="h-0.5 w-full animate-road-stripe opacity-80" />

                {/* Lane 2: DOWN Road (Districts -> Dhaka) */}
                <div className="flex items-center justify-between relative z-10 flex-row-reverse">
                  <div className="flex items-center gap-1.5 animate-bus-cruise" style={{ animationDelay: "1.5s" }}>
                    <span className="text-sm">🚌</span>
                    <span className="text-[9px] font-mono font-black text-amber-300 bg-stone-950/90 px-1.5 py-0.5 rounded border border-amber-500/40">
                      HN-205 • ৭৬ কিমি/ঘ
                    </span>
                  </div>
                  <span className="text-[8px] font-mono text-amber-400/70 font-bold">⬅ ডাউন লেন</span>
                </div>
              </div>

              {/* Waypoint Stations Pill Strip */}
              <div className="flex items-center justify-between text-[9px] text-zinc-400 pt-1 font-mono">
                <span>পদ্মা/মেঘনা টোল: <strong className="text-emerald-400">ক্লিয়ার</strong></span>
                <span>রোড ট্রাফিক: <strong className="text-emerald-400">স্বাভাবিক</strong></span>
              </div>
            </div>

            {/* Quick Live Active Buses Ticker */}
            <div className="grid grid-cols-2 gap-2 text-[10px] text-zinc-300">
              <div className="bg-stone-950/70 p-2 rounded-xl border border-stone-800">
                <span className="text-zinc-500 block">মহাসড়কে এক্সপ্রেস বাস</span>
                <span className="font-mono font-black text-sm text-emerald-400">{stats.activeCruising} টি রানিং</span>
              </div>
              <div className="bg-stone-950/70 p-2 rounded-xl border border-stone-800">
                <span className="text-zinc-500 block">টার্মিনালে প্রস্তুত</span>
                <span className="font-mono font-black text-sm text-amber-400">{stats.boardingOrTerminal} টি বোর্ডিং</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. REAL-TIME TRANSIT KPI METRICS BAR */}
      <div className="mx-auto max-w-7xl grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 shadow-2xs">
          <div className="flex items-center justify-between text-zinc-500 mb-1">
            <span className="text-xs font-bold">
              {lang === "bn" ? "আজকের মোট বাস শিডিউল" : "Today's Bus Schedules"}
            </span>
            <Bus className="h-4 w-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-black text-zinc-900 dark:text-zinc-100 font-mono">
            {stats.total}{" "}
            <span className="text-xs font-normal text-zinc-400">
              {lang === "bn" ? "টি ট্রিপ" : "Trips"}
            </span>
          </div>
          <span className="text-[11px] text-zinc-500">
            {lang === "bn" ? "আপ ও ডাউন উভয় রুট অন্তর্ভুক্ত" : "Up & down routes included"}
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 shadow-2xs">
          <div className="flex items-center justify-between text-zinc-500 mb-1">
            <span className="text-xs font-bold">
              {lang === "bn" ? "মহাসড়কে LIVE ট্র্যাকিং" : "Currently Active on Highway"}
            </span>
            <Radio className="h-4 w-4 text-rose-500 animate-pulse" />
          </div>
          <div className="text-2xl font-black text-rose-600 dark:text-rose-400 font-mono">
            {stats.activeCruising}{" "}
            <span className="text-xs font-normal text-zinc-400">
              {lang === "bn" ? "টি চলমান" : "En Route"}
            </span>
          </div>
          <span className="text-[11px] text-zinc-500">
            {lang === "bn" ? "হাইওয়েতে গতিশীল বা রেস্ট স্টপে" : "Cruising or at food break"}
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 shadow-2xs">
          <div className="flex items-center justify-between text-zinc-500 mb-1">
            <span className="text-xs font-bold">
              {lang === "bn" ? "সময়ানুবর্তিতা পারফরম্যান্স" : "On-Time Reliability"}
            </span>
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400 font-mono">
            {stats.onTimeRate}%
          </div>
          <span className="text-[11px] text-zinc-500">
            {lang === "bn" ? "নির্ধারিত হাইওয়ে সময়সূচি বজায়" : "Schedule adherence rate"}
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 shadow-2xs">
          <div className="flex items-center justify-between text-zinc-500 mb-1">
            <span className="text-xs font-bold">
              {lang === "bn" ? "সর্বনিম্ন টিকিট ভাড়া শুরু" : "Fares Starting From"}
            </span>
            <Ticket className="h-4 w-4 text-amber-500" />
          </div>
          <div className="text-2xl font-black text-amber-600 dark:text-amber-400 font-mono">
            {lang === "bn" ? "৳ ৬৮০" : "BDT 680"}{" "}
            <span className="text-xs font-normal text-zinc-400">
              {lang === "bn" ? "থেকে শুরু" : "Upwards"}
            </span>
          </div>
          <span className="text-[11px] text-zinc-500">
            {lang === "bn" ? "সরাসরি কাউন্টার ও অনলাইন টিকিট" : "Direct counter & online rate"}
          </span>
        </div>
      </div>

      {/* 3.5. ULTRA-PREMIUM BUS JOURNEY ROUTE PLANNER (DIRECTLY BELOW TODAY'S BUS SCHEDULES) */}
      <div className="mx-auto max-w-7xl rounded-3xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xl shadow-emerald-950/5 dark:shadow-black/50 p-6 sm:p-8 relative overflow-hidden backdrop-blur-md space-y-6">
        {/* Top Decorative Gradient Accent Bar */}
        <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-emerald-500 via-teal-400 to-amber-500" />

        {/* Header with Title & Badge */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-150 dark:border-zinc-800 pb-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 dark:bg-emerald-950/80 px-3 py-1 text-xs font-black text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
              <span>{lang === "bn" ? "🚌 এক্সপ্রেস বাস রুট সার্চ ও লাইভ শিডিউল" : "🚌 Highway Express Route Planner"}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-zinc-100 tracking-tight">
              {lang === "bn" ? "কোথা থেকে কোথায় যাবেন?" : "Where are you traveling to?"}
            </h2>
            <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
              {lang === "bn"
                ? "যাত্রার শুরু ও গন্তব্য লিখুন বা সিলেক্ট করুন — সাথে সাথে সংশ্লিষ্ট সব বাস কোম্পানি, ভাড়া ও ছাড়ার সময় পেয়ে যাবেন"
                : "Select origin and destination to discover verified operators, counter helplines, live highway telemetry & schedules"}
            </p>
          </div>

          {(fromCity || toCity) && (
            <button
              onClick={() => {
                setFromCity("");
                setToCity("");
              }}
              className="self-start sm:self-auto text-xs font-bold text-rose-600 dark:text-rose-400 hover:text-rose-700 hover:underline flex items-center gap-1.5 cursor-pointer bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 px-3.5 py-2 rounded-xl transition-all shadow-2xs"
            >
              <X className="h-3.5 w-3.5" />
              <span>{lang === "bn" ? "রুট রিসেট (সব বাস দেখুন)" : "Reset Route Filter"}</span>
            </button>
          )}
        </div>

        {/* CONNECTED SEARCH INPUT BOXES WITH ELEGANT SWAP */}
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-3 relative z-30">
          {/* 1. FROM (কোথা থেকে) */}
          <div className="relative">
            <div className="rounded-2xl border-2 border-zinc-200/90 dark:border-zinc-750 bg-zinc-50 hover:bg-emerald-50/20 focus-within:bg-white dark:bg-zinc-950/70 dark:hover:bg-zinc-950 dark:focus-within:bg-zinc-900 focus-within:border-emerald-500 dark:focus-within:border-emerald-400 transition-all p-3 shadow-inner">
              <label className="block text-[11px] font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-400 flex items-center justify-between mb-1 cursor-pointer">
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>{lang === "bn" ? "যাত্রার শুরু (কোথা থেকে):" : "Origin (From):"}</span>
                </span>
                {fromCity && (
                  <button
                    type="button"
                    onClick={() => setFromCity("")}
                    className="text-[10px] text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 cursor-pointer"
                  >
                    মুছুন
                  </button>
                )}
              </label>

              <div className="relative flex items-center">
                <input
                  type="text"
                  value={fromCity}
                  onChange={(e) => {
                    setFromCity(e.target.value);
                    setIsFromOpen(true);
                  }}
                  onFocus={() => {
                    setIsFromOpen(true);
                    setIsToOpen(false);
                  }}
                  placeholder={
                    lang === "bn"
                      ? "জেলা বা টার্মিনালের নাম লিখুন (উদা: ঢাকা, সায়েদাবাদ, চট্টগ্রাম...)"
                      : "Type district or terminal name (e.g. Dhaka, Sayedabad...)"
                  }
                  className="w-full text-zinc-900 dark:text-zinc-100 font-black text-sm sm:text-base placeholder:text-zinc-400 dark:placeholder:text-zinc-500 placeholder:font-normal bg-transparent focus:outline-hidden pr-6"
                />
                {fromCity && (
                  <button
                    type="button"
                    onClick={() => setFromCity("")}
                    className="absolute right-0 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 cursor-pointer p-1"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>

            {/* AUTO-SUGGESTION POPUP FOR FROM */}
            {isFromOpen && (
              <div className="absolute left-0 right-0 top-full mt-2 bg-white/98 dark:bg-zinc-900/98 backdrop-blur-2xl border-2 border-emerald-400/40 dark:border-emerald-500/40 rounded-2xl shadow-2xl p-4 z-50 max-h-84 overflow-y-auto space-y-3 animate-fade-in">
                <div className="flex items-center justify-between text-xs font-bold text-zinc-500 dark:text-zinc-400 border-b border-zinc-150 dark:border-zinc-800 pb-2">
                  <span>{fromCity.trim() ? "🔍 অনুসন্ধান ফলাফল" : "🔥 জনপ্রিয় বাস হাব ও জেলাসমূহ (১-ক্লিক নির্বাচন)"}</span>
                  <button
                    type="button"
                    onClick={() => setIsFromOpen(false)}
                    className="text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-pointer text-xs"
                  >
                    বন্ধ করুন ✕
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {filteredFromDistricts.slice(0, 18).map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => {
                        setFromCity(d.nameBn);
                        setIsFromOpen(false);
                        setActiveTab("live_tracking");
                      }}
                      className={`p-2.5 rounded-xl text-left transition-all cursor-pointer border ${
                        fromCity === d.nameBn
                          ? "bg-emerald-600 text-white border-emerald-500 shadow-md shadow-emerald-600/20"
                          : "bg-zinc-50 hover:bg-emerald-50/70 border-zinc-200 hover:border-emerald-400 dark:bg-zinc-950 dark:border-zinc-800 dark:hover:bg-emerald-950/40 text-zinc-800 dark:text-zinc-200"
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-black">
                        <span>📍 {d.nameBn}</span>
                        <span className="text-[9px] opacity-70 font-normal">{d.divisionBn}</span>
                      </div>
                      {d.terminalsBn && d.terminalsBn.length > 0 && (
                        <p className="text-[10px] text-zinc-400 dark:text-zinc-500 truncate mt-0.5">
                          {d.terminalsBn[0]}
                        </p>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* SWAP BUTTON (⇄) */}
          <div className="flex justify-center -my-1 md:my-0">
            <button
              type="button"
              onClick={handleSwapRoute}
              title="যাত্রা ও গন্তব্য অদল-বদল করুন"
              className="h-12 w-12 rounded-full bg-white dark:bg-zinc-800 border-2 border-emerald-500 text-emerald-600 dark:text-emerald-400 shadow-md hover:bg-emerald-600 hover:text-white dark:hover:bg-emerald-500 dark:hover:text-zinc-950 transition-all flex items-center justify-center cursor-pointer group active:scale-95"
            >
              <ArrowLeftRight className="h-4 w-4 transition-transform group-hover:rotate-180 duration-300" />
            </button>
          </div>

          {/* 2. TO (কোথায় যাবেন) */}
          <div className="relative">
            <div className="rounded-2xl border-2 border-zinc-200/90 dark:border-zinc-750 bg-zinc-50 hover:bg-rose-50/20 focus-within:bg-white dark:bg-zinc-950/70 dark:hover:bg-zinc-950 dark:focus-within:bg-zinc-900 focus-within:border-rose-500 dark:focus-within:border-rose-400 transition-all p-3 shadow-inner">
              <label className="block text-[11px] font-black uppercase tracking-wider text-rose-700 dark:text-rose-400 flex items-center justify-between mb-1 cursor-pointer">
                <span className="flex items-center gap-1.5">
                  <Milestone className="h-3.5 w-3.5 text-rose-600 dark:text-rose-400" />
                  <span>{lang === "bn" ? "গন্তব্য জেলা (কোথায় যাবেন):" : "Destination (To):"}</span>
                </span>
                {toCity && (
                  <button
                    type="button"
                    onClick={() => setToCity("")}
                    className="text-[10px] text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 cursor-pointer"
                  >
                    মুছুন
                  </button>
                )}
              </label>

              <div className="relative flex items-center">
                <input
                  type="text"
                  value={toCity}
                  onChange={(e) => {
                    setToCity(e.target.value);
                    setIsToOpen(true);
                  }}
                  onFocus={() => {
                    setIsToOpen(true);
                    setIsFromOpen(false);
                  }}
                  placeholder={
                    lang === "bn"
                      ? "গন্তব্যের নাম লিখুন (উদা: কক্সবাজার, সিলেট, রংপুর, খুলনা...)"
                      : "Type destination city (e.g. Cox's Bazar, Sylhet...)"
                  }
                  className="w-full text-zinc-900 dark:text-zinc-100 font-black text-sm sm:text-base placeholder:text-zinc-400 dark:placeholder:text-zinc-500 placeholder:font-normal bg-transparent focus:outline-hidden pr-6"
                />
                {toCity && (
                  <button
                    type="button"
                    onClick={() => setToCity("")}
                    className="absolute right-0 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 cursor-pointer p-1"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>

            {/* AUTO-SUGGESTION POPUP FOR TO */}
            {isToOpen && (
              <div className="absolute left-0 right-0 top-full mt-2 bg-white/98 dark:bg-zinc-900/98 backdrop-blur-2xl border-2 border-rose-400/40 dark:border-rose-500/40 rounded-2xl shadow-2xl p-4 z-50 max-h-84 overflow-y-auto space-y-3 animate-fade-in">
                <div className="flex items-center justify-between text-xs font-bold text-zinc-500 dark:text-zinc-400 border-b border-zinc-150 dark:border-zinc-800 pb-2">
                  <span>{toCity.trim() ? "🔍 অনুসন্ধান ফলাফল" : "🔥 জনপ্রিয় গন্তব্যসমূহ (১-ক্লিক নির্বাচন)"}</span>
                  <button
                    type="button"
                    onClick={() => setIsToOpen(false)}
                    className="text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-pointer text-xs"
                  >
                    বন্ধ করুন ✕
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {filteredToDistricts.slice(0, 18).map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => {
                        setToCity(d.nameBn);
                        setIsToOpen(false);
                        setActiveTab("live_tracking");
                      }}
                      className={`p-2.5 rounded-xl text-left transition-all cursor-pointer border ${
                        toCity === d.nameBn
                          ? "bg-rose-600 text-white border-rose-500 shadow-md shadow-rose-600/20"
                          : "bg-zinc-50 hover:bg-rose-50/70 border-zinc-200 hover:border-rose-400 dark:bg-zinc-950 dark:border-zinc-800 dark:hover:bg-rose-950/40 text-zinc-800 dark:text-zinc-200"
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-black">
                        <span>🏁 {d.nameBn}</span>
                        <span className="text-[9px] opacity-70 font-normal">{d.divisionBn}</span>
                      </div>
                      {d.terminalsBn && d.terminalsBn.length > 0 && (
                        <p className="text-[10px] text-zinc-400 dark:text-zinc-500 truncate mt-0.5">
                          {d.terminalsBn[0]}
                        </p>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* POPULAR ONE-CLICK DIRECT ROUTE PILLS */}
        <div className="space-y-2 pt-1">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none text-xs font-bold">
            <span className="text-zinc-400 dark:text-zinc-500 shrink-0 text-[11px] flex items-center gap-1">
              <Sparkles className="h-3.5 w-3.5 text-amber-500" />
              <span>{lang === "bn" ? "জনপ্রিয় সরাসরি রুট:" : "Popular Direct Routes:"}</span>
            </span>
            {[
              { from: "ঢাকা", to: "কক্সবাজার" },
              { from: "ঢাকা", to: "সিলেট" },
              { from: "ঢাকা", to: "চট্টগ্রাম" },
              { from: "ঢাকা", to: "রাজশাহী" },
              { from: "ঢাকা", to: "বরিশাল" },
              { from: "ঢাকা", to: "রংপুর" },
              { from: "ঢাকা", to: "বগুড়া" },
              { from: "ঢাকা", to: "খুলনা" },
              { from: "ঢাকা", to: "কুয়াকাটা" },
              { from: "ঢাকা", to: "বেনাপোল" },
              { from: "ঢাকা", to: "কুষ্টিয়া" },
              { from: "ঢাকা", to: "দিনাজপুর" },
              { from: "কক্সবাজার", to: "ঢাকা" },
              { from: "সিলেট", to: "ঢাকা" },
            ].map((r, idx) => {
              const isActive = fromCity === r.from && toCity === r.to;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setFromCity(r.from);
                    setToCity(r.to);
                    setIsFromOpen(false);
                    setIsToOpen(false);
                    setActiveTab("live_tracking");
                  }}
                  className={`rounded-xl px-3.5 py-1.5 transition-all whitespace-nowrap cursor-pointer text-xs flex items-center gap-1.5 border ${
                    isActive
                      ? "bg-emerald-600 text-white border-emerald-600 shadow-md shadow-emerald-600/20 font-black"
                      : "bg-zinc-100 hover:bg-emerald-50 hover:text-emerald-700 text-zinc-700 border-zinc-200/90 dark:bg-zinc-800 dark:hover:bg-emerald-950/40 dark:text-zinc-300 dark:border-zinc-700"
                  }`}
                >
                  <span>{r.from}</span>
                  <span className="text-emerald-500 font-black">➔</span>
                  <span>{r.to}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ACTIVE ROUTE SUMMARY BADGE WITH DIRECT ACTION */}
        {(fromCity || toCity) && (
          <div className="rounded-2xl bg-gradient-to-r from-emerald-50 via-teal-50 to-emerald-50 dark:from-emerald-950/50 dark:via-zinc-900 dark:to-emerald-950/50 border border-emerald-300 dark:border-emerald-800 p-4 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm">
            <div className="flex items-center gap-2.5">
              <span className="h-3 w-3 rounded-full bg-emerald-500 animate-ping" />
              <div className="space-y-0.5">
                <div className="text-zinc-900 dark:text-zinc-100 font-black text-sm flex items-center gap-2">
                  <span>
                    {fromCity && toCity
                      ? `🚌 ${fromCity} ➔ ${toCity} এক্সপ্রেস বাস`
                      : fromCity
                      ? `🚌 ${fromCity} থেকে ছাড়ার বাসসমূহ`
                      : `🚌 ${toCity} পৌঁছানোর বাসসমূহ`}
                  </span>
                  <span className="bg-emerald-600 text-white font-mono px-2 py-0.5 rounded-full text-xs">
                    {sortedTrips.length} টি বাস
                  </span>
                </div>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                  নিচে এই রুটের প্রতিটি বাসের কাউন্টার, ভাড়ার তালিকা ও লাইভ হাইওয়ে রাডার দেখানো হচ্ছে
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveTab("live_tracking")}
                className="rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-1.5 text-xs font-bold transition-all shadow-xs cursor-pointer"
              >
                লাইভ বাস দেখুন ↓
              </button>
              <button
                type="button"
                onClick={() => {
                  setFromCity("");
                  setToCity("");
                }}
                className="rounded-xl border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-300 px-2.5 py-1.5 text-xs font-bold cursor-pointer"
              >
                রিসেট
              </button>
            </div>
          </div>
        )}
      </div>


      {/* 4. PRIMARY NAVIGATION TABS (BDTICKETS, LIVE TRACKING, TOLLS, TERMINALS) */}
      <div className="mx-auto max-w-7xl flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-3 gap-3 overflow-x-auto scrollbar-none">
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setActiveTab("bdtickets")}
            className={`flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-black transition-all cursor-pointer whitespace-nowrap ${
              activeTab === "bdtickets"
                ? "bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 text-white shadow-md shadow-emerald-600/30 ring-2 ring-emerald-500/30"
                : "bg-white text-zinc-700 hover:bg-zinc-100 dark:bg-zinc-900 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800"
            }`}
          >
            <Ticket className="h-3.5 w-3.5 text-emerald-300" />
            <span>
              {lang === "bn"
                ? "🎫 bdtickets লাইভ টিকেট ও রুট (১২৮+ রুট)"
                : "🎫 bdtickets Live Routes & Fares"}
            </span>
            <span className="rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[10px] px-1.5 py-0.2 font-mono">
              লাইভ
            </span>
          </button>

          <button
            onClick={() => setActiveTab("live_tracking")}
            className={`flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-black transition-all cursor-pointer whitespace-nowrap ${
              activeTab === "live_tracking"
                ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
                : "bg-white text-zinc-700 hover:bg-zinc-100 dark:bg-zinc-900 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800"
            }`}
          >
            <Bus className="h-3.5 w-3.5 text-white" />
            <span>
              {lang === "bn"
                ? "এক্সপ্রেস বাস লাইভ ট্র্যাকিং ও শিডিউল"
                : "🚌 Highway Live Radar & Schedule"}
            </span>
          </button>

          <button
            onClick={() => setActiveTab("dhaka_local")}
            className={`flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-black transition-all cursor-pointer whitespace-nowrap ${
              activeTab === "dhaka_local"
                ? "bg-sky-600 text-white shadow-md shadow-sky-600/20"
                : "bg-white text-zinc-700 hover:bg-zinc-100 dark:bg-zinc-900 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800"
            }`}
          >
            <Bus className="h-3.5 w-3.5 text-sky-200" />
            <span>
              {lang === "bn"
                ? "🚌 ঢাকা লোকাল বাস রুট ও বিআরটিএ ভাড়া (১২৫+ বাস)"
                : "🚌 Dhaka City Local Buses (125+)"}
            </span>
          </button>

          <button
            onClick={() => setActiveTab("all_districts")}
            className={`flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-black transition-all cursor-pointer whitespace-nowrap ${
              activeTab === "all_districts"
                ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/20"
                : "bg-white text-zinc-700 hover:bg-zinc-100 dark:bg-zinc-900 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800"
            }`}
          >
            <MapPin className="h-3.5 w-3.5 text-indigo-300" />
            <span>
              {lang === "bn"
                ? "📍 ৬৪ জেলার শীর্ষ ৩ বাস ডিরেক্টরি"
                : "📍 64 Districts Top 3 Buses"}
            </span>
          </button>

          <button
            onClick={() => setActiveTab("travel_places")}
            className={`flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-black transition-all cursor-pointer whitespace-nowrap ${
              activeTab === "travel_places"
                ? "bg-rose-600 text-white shadow-md shadow-rose-600/20"
                : "bg-white text-zinc-700 hover:bg-zinc-100 dark:bg-zinc-900 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800"
            }`}
          >
            <Compass className="h-3.5 w-3.5 text-rose-300" />
            <span>
              {lang === "bn"
                ? "🏖️ ভ্রমণ স্থানের সেরা বাস (৮ গন্তব্য)"
                : "🏖️ Tourist Places Buses (Top 8)"}
            </span>
          </button>

          <button
            onClick={() => setActiveTab("tolls")}
            className={`flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-black transition-all cursor-pointer whitespace-nowrap ${
              activeTab === "tolls"
                ? "bg-amber-600 text-white shadow-md shadow-amber-600/20"
                : "bg-white text-zinc-700 hover:bg-zinc-100 dark:bg-zinc-900 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800"
            }`}
          >
            <Coins className="h-3.5 w-3.5 text-amber-300" />
            <span>
              {lang === "bn"
                ? "সেতু ও এক্সপ্রেসওয়ে টোল"
                : "Bridge & Expressway Tolls"}
            </span>
          </button>

          <button
            onClick={() => setActiveTab("terminals_fares")}
            className={`flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-black transition-all cursor-pointer whitespace-nowrap ${
              activeTab === "terminals_fares"
                ? "bg-teal-700 text-white shadow-md shadow-teal-700/20"
                : "bg-white text-zinc-700 hover:bg-zinc-100 dark:bg-zinc-900 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800"
            }`}
          >
            <Building className="h-3.5 w-3.5" />
            <span>
              {lang === "bn"
                ? "বাস টার্মিনাল ও বিআরটিএ চার্ট"
                : "Terminals & BRTA Fares"}
            </span>
          </button>
        </div>
      </div>

      {/* 5. TAB 0: BDTICKETS REAL-TIME BUS TICKETS & ROUTES HUB */}
      {activeTab === "bdtickets" && (
        <div className="mx-auto max-w-7xl animate-fade-in">
          <BdTicketsLiveHub />
        </div>
      )}

      {/* 5. TAB 1: LIVE BUS TRACKING & BIDIRECTIONAL DEPARTURES */}
      {activeTab === "live_tracking" && (
        <div className="mx-auto max-w-7xl space-y-6 animate-fade-in">
          {/* Quick Switch to Dhaka City Local Buses */}
          <div className="rounded-2xl border border-sky-400/40 bg-gradient-to-r from-sky-500/10 via-indigo-500/5 to-transparent p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
            <div className="flex items-center gap-2.5">
              <span className="p-2 rounded-xl bg-sky-500/15 text-sky-700 dark:text-sky-300 text-lg">🚌</span>
              <div>
                <span className="text-xs font-black text-zinc-900 dark:text-white block">
                  ঢাকার ভেতরে কোনো নির্দিষ্ট স্থানে যাওয়ার লোকাল বাস ও ভাড়া খুঁজছেন?
                </span>
                <span className="text-[11px] text-zinc-500 dark:text-zinc-400 block">
                  মিরপুর, উত্তরা, মতিঝিল, ধানমন্ডি, বাড্ডা, কুড়িল সহ ১২৫+ লোকাল বাসের রুট ও স্টপেজ টু স্টপেজ বিআরটিএ ভাড়া
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setActiveTab("dhaka_local")}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-black shrink-0 transition-all shadow-md shadow-sky-600/20 active:scale-95 cursor-pointer"
            >
              <span>ঢাকা লোকাল বাস ফাইন্ডার খুলুন</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* DIRECTION SWITCHER, SCHEDULE MODE & VIEW CONTROLS (ORGANIZED & TIDY) */}
          <div className="rounded-3xl border border-zinc-200/90 bg-white p-5 sm:p-6 dark:border-zinc-800 dark:bg-zinc-900 shadow-sm space-y-4">
            {/* ROW 1: DIRECTION & VIEW MODE HEADER */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-150 dark:border-zinc-800 pb-3.5">
              {/* Direction Segmented Control */}
              <div className="flex items-center gap-1 bg-zinc-100 dark:bg-zinc-800/80 p-1 rounded-2xl border border-zinc-200/80 dark:border-zinc-700">
                <button
                  onClick={() => setDirectionFilter("all")}
                  className={`rounded-xl px-3.5 py-1.5 text-xs font-black transition-all cursor-pointer ${
                    directionFilter === "all"
                      ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-2xs"
                      : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-300"
                  }`}
                >
                  {lang === "bn" ? "সকল বাস ট্রিপ" : "All Trips"}
                </button>
                <button
                  onClick={() => setDirectionFilter("UP")}
                  className={`flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-black transition-all cursor-pointer ${
                    directionFilter === "UP"
                      ? "bg-emerald-600 text-white shadow-xs"
                      : "text-zinc-600 hover:text-emerald-700 dark:text-zinc-300"
                  }`}
                >
                  <span>⬆️</span>
                  <span>{lang === "bn" ? "ঢাকা থেকে (আপ ট্রিপ)" : "Up (From Dhaka)"}</span>
                </button>
                <button
                  onClick={() => setDirectionFilter("DOWN")}
                  className={`flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-black transition-all cursor-pointer ${
                    directionFilter === "DOWN"
                      ? "bg-amber-600 text-white shadow-xs"
                      : "text-zinc-600 hover:text-amber-700 dark:text-zinc-300"
                  }`}
                >
                  <span>⬇️</span>
                  <span>{lang === "bn" ? "ঢাকায় ফেরা (ডাউন ট্রিপ)" : "Down (To Dhaka)"}</span>
                </button>
              </div>

              {/* Schedule Mode & View Mode */}
              <div className="flex items-center gap-2 self-end sm:self-auto">
                <div className="flex items-center gap-1 bg-emerald-50 dark:bg-emerald-950/60 p-1 rounded-2xl border border-emerald-200 dark:border-emerald-800">
                  <button
                    onClick={() => setScheduleMode("window")}
                    className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-black transition-all cursor-pointer ${
                      scheduleMode === "window"
                        ? "bg-emerald-600 text-white shadow-xs"
                        : "text-emerald-900 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/40"
                    }`}
                  >
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                    </span>
                    <span className="font-mono tracking-wider font-black">LIVE হাইওয়ে</span>
                  </button>

                  <button
                    onClick={() => setScheduleMode("24h")}
                    className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-black transition-all cursor-pointer ${
                      scheduleMode === "24h"
                        ? "bg-emerald-600 text-white shadow-xs"
                        : "text-emerald-900 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/40"
                    }`}
                  >
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{lang === "bn" ? "২৪ ঘণ্টার মাস্টার শিডিউল" : "24H Master Schedule"}</span>
                  </button>
                </div>

                {/* View Toggle */}
                <div className="flex items-center gap-1 bg-zinc-100 dark:bg-zinc-800 p-1 rounded-xl">
                  <button
                    onClick={() => setViewMode("grid")}
                    title="গ্রিড কার্ড ভিউ"
                    className={`p-1.5 rounded-lg transition-all cursor-pointer ${
                      viewMode === "grid"
                        ? "bg-white text-emerald-600 shadow-2xs dark:bg-zinc-900 dark:text-emerald-400 font-bold"
                        : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200"
                    }`}
                  >
                    <LayoutGrid className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setViewMode("table")}
                    title="টেবিল ভিউ"
                    className={`p-1.5 rounded-lg transition-all cursor-pointer ${
                      viewMode === "table"
                        ? "bg-white text-emerald-600 shadow-2xs dark:bg-zinc-900 dark:text-emerald-400 font-bold"
                        : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-200"
                    }`}
                  >
                    <LayoutList className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* ROW 2: CLEAN FILTER DROPDOWNS & QUICK SEARCH IN ONE TIDY ROW */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {/* 1. Bus Operator Filter Dropdown */}
              <div className="space-y-1">
                <label className="text-[11px] font-black uppercase tracking-wider text-zinc-500 dark:text-zinc-400 flex items-center gap-1">
                  <Bus className="h-3.5 w-3.5 text-emerald-600" />
                  <span>{lang === "bn" ? "বাস অপারেটর / কোম্পানি:" : "Bus Operator:"}</span>
                </label>
                <div className="relative">
                  <select
                    value={selectedOperatorFilter}
                    onChange={(e) => setSelectedOperatorFilter(e.target.value)}
                    className="w-full rounded-2xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/90 text-zinc-900 dark:text-zinc-100 text-xs sm:text-sm font-bold py-2.5 px-3 focus:outline-hidden focus:ring-2 focus:ring-emerald-500 cursor-pointer appearance-none shadow-xs"
                  >
                    <option value="all">
                      {lang === "bn" ? `সব অপারেটর (${busTripsWithLiveState.length} টি ট্রিপ)` : `All Operators (${busTripsWithLiveState.length} Trips)`}
                    </option>
                    {operatorList.map((op) => (
                      <option key={op.operatorCode} value={op.operatorCode}>
                        {op.operatorBn} ({op.operatorEn}) — {op.count}টি ট্রিপ
                      </option>
                    ))}
                  </select>
                  <ChevronRight className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400 rotate-90 pointer-events-none" />
                </div>
              </div>

              {/* 2. Destination District Quick Filter Dropdown */}
              <div className="space-y-1">
                <label className="text-[11px] font-black uppercase tracking-wider text-zinc-500 dark:text-zinc-400 flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-rose-500" />
                  <span>{lang === "bn" ? "গন্তব্য জেলা ফিল্টার:" : "Destination District:"}</span>
                </label>
                <div className="relative">
                  <select
                    value={selectedCityFilter}
                    onChange={(e) => setSelectedCityFilter(e.target.value)}
                    className="w-full rounded-2xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/90 text-zinc-900 dark:text-zinc-100 text-xs sm:text-sm font-bold py-2.5 px-3 focus:outline-hidden focus:ring-2 focus:ring-emerald-500 cursor-pointer appearance-none shadow-xs"
                  >
                    <option value="all">
                      {lang === "bn" ? "সকল জেলা ও শহর" : "All Districts & Cities"}
                    </option>
                    {destinationList.map((city) => (
                      <option key={city} value={city}>
                        📍 {city}
                      </option>
                    ))}
                  </select>
                  <ChevronRight className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400 rotate-90 pointer-events-none" />
                </div>
              </div>

              {/* 3. Search Box */}
              <div className="space-y-1 sm:col-span-2 lg:col-span-1">
                <label className="text-[11px] font-black uppercase tracking-wider text-zinc-500 dark:text-zinc-400 flex items-center justify-between">
                  <span className="flex items-center gap-1">
                    <Search className="h-3.5 w-3.5 text-zinc-400" />
                    <span>{lang === "bn" ? "জেলা বা বাসের নাম দিয়ে খুঁজুন:" : "Quick Search by District or Bus:"}</span>
                  </span>
                  {activeDistrictScheduleInfo && (
                    <span className="text-[10px] font-black text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping" />
                      <span>{activeDistrictScheduleInfo.districtNameBn} এর ৪টি বাস রেডি</span>
                    </span>
                  )}
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder={lang === "bn" ? "জেলার নাম (যেমন: কক্সবাজার, সিলেট, রংপুর), কোচ..." : "Type district (e.g. Cox's Bazar, Sylhet), coach..."}
                    className="w-full rounded-2xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/90 text-zinc-900 dark:text-zinc-100 text-xs sm:text-sm font-bold py-2.5 pl-3 pr-8 focus:outline-hidden focus:ring-2 focus:ring-emerald-500 shadow-xs"
                  />
                  {search && (
                    <button
                      onClick={() => {
                        setSearch("");
                        setSelectedDistrictSchedule("");
                      }}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 p-1 cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* 🔥 64 DISTRICTS DIVISION TABS & QUICK DISTRICT SELECTOR */}
            <div className="space-y-2 pt-1 border-t border-zinc-100 dark:border-zinc-800">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 text-xs">
                <span className="text-[11px] font-black uppercase tracking-wider text-emerald-800 dark:text-emerald-300 flex items-center gap-1">
                  <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                  <span>{lang === "bn" ? "৬৪ জেলার আন্তঃজেলা বাস সার্ভিস ও শিডিউল (১ ক্লিকে দেখুন):" : "Intercity Bus Operators for All 64 Districts:"}</span>
                </span>
                {activeDistrictScheduleInfo && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedDistrictSchedule("");
                      if (findDistrictBusService(search)) setSearch("");
                    }}
                    className="text-[11px] font-bold text-rose-600 dark:text-rose-400 hover:underline cursor-pointer flex items-center gap-1 self-start sm:self-auto"
                  >
                    <span>শিডিউল বন্ধ করুন ✕</span>
                  </button>
                )}
              </div>

              {/* 8-Division Segmented Filter Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs">
                {BUS_DIVISIONS.map((div) => {
                  const isActive = selectedDivisionTab === div.id;
                  return (
                    <button
                      key={div.id}
                      type="button"
                      onClick={() => setSelectedDivisionTab(div.id)}
                      className={`px-3 py-1 rounded-full text-xs font-bold transition-all shrink-0 cursor-pointer ${
                        isActive
                          ? "bg-emerald-600 text-white shadow-xs scale-102 font-black"
                          : "bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700 hover:border-emerald-400"
                      }`}
                    >
                      <span>{div.nameBn}</span>
                    </button>
                  );
                })}
              </div>

              {/* Dynamic 64-District Chips Grid */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs font-bold">
                {districtListForDivision.map((dist) => {
                  const isSelected = activeDistrictScheduleInfo?.districtId === dist.districtId;
                  return (
                    <button
                      key={dist.districtId}
                      type="button"
                      onClick={() => {
                        setSelectedDistrictSchedule(dist.districtNameBn);
                        setSearch(dist.districtNameBn);
                      }}
                      className={`px-3 py-1.5 rounded-xl whitespace-nowrap transition-all border cursor-pointer text-xs flex items-center gap-1 shrink-0 ${
                        isSelected
                          ? "bg-emerald-600 text-white border-emerald-600 shadow-md shadow-emerald-600/20 font-black scale-105"
                          : "bg-zinc-100 hover:bg-emerald-50 hover:text-emerald-700 dark:bg-zinc-800 dark:hover:bg-emerald-950/40 text-zinc-750 dark:text-zinc-250 border-zinc-200 dark:border-zinc-700"
                      }`}
                    >
                      <span>📍 {dist.districtNameBn}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 🚌 INSTANT DISTRICT 4-BUS COMPANIES & DEPARTURE SCHEDULE CONTAINER (SEARCH BOX ER NICHE) */}
            {activeDistrictScheduleInfo ? (
              <div className="rounded-3xl border-2 border-emerald-500/40 bg-gradient-to-br from-emerald-50/60 via-white to-teal-50/40 dark:from-zinc-900 dark:via-zinc-900/95 dark:to-emerald-950/30 p-5 sm:p-6 shadow-xl space-y-5 animate-fade-in relative overflow-hidden">
                {/* Top Accent Strip */}
                <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-emerald-500 via-teal-400 to-amber-500" />

                {/* District Header & Meta */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-emerald-100 dark:border-zinc-800 pb-4">
                  <div className="space-y-1">
                    <div className="inline-flex items-center gap-2 rounded-full bg-emerald-600 text-white px-3 py-0.5 text-xs font-black shadow-xs">
                      <Bus className="h-3.5 w-3.5" />
                      <span>{lang === "bn" ? "৪টি শীর্ষ বাস কোম্পানি ও পূর্ণাঙ্গ ছাড়ার সময়সূচি" : "4 Top Bus Operators & Full Departure Timetable"}</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                      <span>📍 {activeDistrictScheduleInfo.districtNameBn} ({activeDistrictScheduleInfo.districtNameEn})</span>
                      <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-950/80 px-2 py-0.5 rounded-lg border border-emerald-200 dark:border-emerald-800 font-mono">
                        {activeDistrictScheduleInfo.divisionBn} বিভাগ
                      </span>
                    </h3>
                    <div className="text-xs text-zinc-600 dark:text-zinc-400 flex flex-wrap items-center gap-x-4 gap-y-1 pt-0.5">
                      <span>🛣️ দূরত্ব: <strong className="text-emerald-700 dark:text-emerald-400 font-mono">{activeDistrictScheduleInfo.distanceKm} কিমি</strong></span>
                      <span>⏱️ আনুমানিক যাত্রা সময়: <strong className="text-emerald-700 dark:text-emerald-400">{activeDistrictScheduleInfo.estTravelTimeBn}</strong></span>
                      <span>🏢 ঢাকার প্রধান কাউন্টার হাব: <strong className="text-zinc-800 dark:text-zinc-200">{activeDistrictScheduleInfo.popularBoardingDhaka}</strong></span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedDistrictSchedule("");
                      if (search === activeDistrictScheduleInfo.districtNameBn || search === activeDistrictScheduleInfo.districtNameEn) {
                        setSearch("");
                      }
                    }}
                    className="self-start sm:self-auto text-xs font-bold text-zinc-500 hover:text-rose-600 dark:text-zinc-400 dark:hover:text-rose-400 flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-all cursor-pointer shadow-2xs"
                  >
                    <X className="h-4 w-4" />
                    <span>বন্ধ করুন</span>
                  </button>
                </div>

                {/* The 4 Bus Companies Responsive Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {activeDistrictScheduleInfo.companies.map((comp, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900/90 shadow-sm hover:shadow-lg transition-all p-4 flex flex-col justify-between space-y-4 relative overflow-hidden group"
                    >
                      {/* Top operator color accent */}
                      <div className={`absolute top-0 inset-x-0 h-1.5 ${comp.badgeColor}`} />

                      <div className="space-y-3">
                        {/* Company Badge & Title */}
                        <div className="flex items-start justify-between gap-2">
                          <div className="space-y-0.5">
                            <span className="text-[10px] font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                              অপারেটর #{idx + 1}
                            </span>
                            <h4 className="text-base font-black text-zinc-900 dark:text-zinc-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                              {comp.nameBn}
                            </h4>
                            <span className="text-[11px] text-zinc-500 dark:text-zinc-400 block font-mono">
                              {comp.nameEn}
                            </span>
                          </div>
                          <span className="text-xs font-black font-mono text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 px-2 py-0.5 rounded-lg shrink-0">
                            {comp.fareRangeBn}
                          </span>
                        </div>

                        {/* Coach Type Badge */}
                        <div className="text-[11px] font-bold text-zinc-700 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-800 px-2.5 py-1.5 rounded-xl flex items-center gap-1.5">
                          <span>🚌</span>
                          <span className="truncate">{comp.busTypeBn}</span>
                        </div>

                        {/* Departure Schedules (Morning, Afternoon, Evening, Night) */}
                        <div className="space-y-2 pt-1 border-t border-zinc-100 dark:border-zinc-800">
                          <span className="text-[10px] font-black uppercase tracking-wider text-zinc-500 dark:text-zinc-400 flex items-center gap-1">
                            <Clock className="h-3 w-3 text-emerald-600" />
                            <span>ছাড়ার সময়সূচি (Departure Times):</span>
                          </span>

                          {/* 🌅 Morning */}
                          <div className="rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/60 dark:border-amber-900/40 p-2 space-y-1">
                            <div className="text-[10px] font-black text-amber-800 dark:text-amber-300 flex items-center justify-between">
                              <span>🌅 সকাল (Morning)</span>
                              <span className="text-[9px] opacity-70 font-normal">৪টি ট্রিপ</span>
                            </div>
                            <div className="flex flex-wrap gap-1 font-mono font-bold text-[11px] text-zinc-800 dark:text-zinc-200">
                              {comp.schedules.morning.map((t, tIdx) => (
                                <span key={tIdx} className="bg-white dark:bg-zinc-800 px-1.5 py-0.5 rounded-md shadow-2xs border border-amber-200/60 dark:border-zinc-700">
                                  {t}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* ☀️ Afternoon */}
                          <div className="rounded-xl bg-sky-50/70 dark:bg-sky-950/30 border border-sky-200/60 dark:border-sky-900/40 p-2 space-y-1">
                            <div className="text-[10px] font-black text-sky-800 dark:text-sky-300 flex items-center justify-between">
                              <span>☀️ দুপুর (Afternoon)</span>
                              <span className="text-[9px] opacity-70 font-normal">৪টি ট্রিপ</span>
                            </div>
                            <div className="flex flex-wrap gap-1 font-mono font-bold text-[11px] text-zinc-800 dark:text-zinc-200">
                              {comp.schedules.afternoon.map((t, tIdx) => (
                                <span key={tIdx} className="bg-white dark:bg-zinc-800 px-1.5 py-0.5 rounded-md shadow-2xs border border-sky-200/60 dark:border-zinc-700">
                                  {t}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* 🌇 Evening */}
                          <div className="rounded-xl bg-orange-50/70 dark:bg-orange-950/30 border border-orange-200/60 dark:border-orange-900/40 p-2 space-y-1">
                            <div className="text-[10px] font-black text-orange-800 dark:text-orange-300 flex items-center justify-between">
                              <span>🌇 সন্ধ্যা (Evening)</span>
                              <span className="text-[9px] opacity-70 font-normal">৪টি ট্রিপ</span>
                            </div>
                            <div className="flex flex-wrap gap-1 font-mono font-bold text-[11px] text-zinc-800 dark:text-zinc-200">
                              {comp.schedules.evening.map((t, tIdx) => (
                                <span key={tIdx} className="bg-white dark:bg-zinc-800 px-1.5 py-0.5 rounded-md shadow-2xs border border-orange-200/60 dark:border-zinc-700">
                                  {t}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* 🌙 Night */}
                          <div className="rounded-xl bg-purple-50/70 dark:bg-purple-950/30 border border-purple-200/60 dark:border-purple-900/40 p-2 space-y-1">
                            <div className="text-[10px] font-black text-purple-800 dark:text-purple-300 flex items-center justify-between">
                              <span>🌙 রাত (Night)</span>
                              <span className="text-[9px] opacity-70 font-normal">৪টি ট্রিপ</span>
                            </div>
                            <div className="flex flex-wrap gap-1 font-mono font-bold text-[11px] text-zinc-800 dark:text-zinc-200">
                              {comp.schedules.night.map((t, tIdx) => (
                                <span key={tIdx} className="bg-white dark:bg-zinc-800 px-1.5 py-0.5 rounded-md shadow-2xs border border-purple-200/60 dark:border-zinc-700">
                                  {t}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Boarding Counter Location */}
                        <div className="text-[11px] text-zinc-500 dark:text-zinc-400 space-y-0.5">
                          <span className="font-bold text-zinc-700 dark:text-zinc-300 block">কাউন্টার হাব:</span>
                          <p className="truncate text-xs font-semibold text-zinc-800 dark:text-zinc-200">{comp.counterAddressBn}</p>
                        </div>
                      </div>

                      {/* Action Helpline & Live Radar Button */}
                      <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800 space-y-2">
                        <a
                          href={`tel:${comp.counterHelpline}`}
                          className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs py-2 transition-all shadow-xs cursor-pointer"
                        >
                          <Phone className="h-3.5 w-3.5" />
                          <span>কাউন্টারে কল: {comp.counterHelpline}</span>
                        </a>

                        <button
                          type="button"
                          onClick={() => {
                            setSelectedOperatorFilter(comp.operatorCode);
                            setSelectedCityFilter(activeDistrictScheduleInfo.districtNameBn);
                          }}
                          className="w-full text-center text-[11px] font-bold text-emerald-700 dark:text-emerald-400 hover:underline cursor-pointer py-1"
                        >
                          এই বাসের হাইওয়ে লাইভ ট্র্যাকিং দেখুন ↓
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-emerald-300/80 dark:border-emerald-800/60 bg-emerald-50/30 dark:bg-emerald-950/20 p-3 text-xs text-zinc-600 dark:text-zinc-400 flex flex-col sm:flex-row items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-base">💡</span>
                  <span>
                    <strong>টিপস:</strong> সার্চ বক্সে যেকোনো জেলার নাম লিখুন (যেমন: <span className="text-emerald-600 dark:text-emerald-400 font-bold underline cursor-pointer" onClick={() => setSearch("কক্সবাজার")}>কক্সবাজার</span>, <span className="text-emerald-600 dark:text-emerald-400 font-bold underline cursor-pointer" onClick={() => setSearch("সিলেট")}>সিলেট</span>, <span className="text-emerald-600 dark:text-emerald-400 font-bold underline cursor-pointer" onClick={() => setSearch("রংপুর")}>রংপুর</span>, <span className="text-emerald-600 dark:text-emerald-400 font-bold underline cursor-pointer" onClick={() => setSearch("বগুড়া")}>বগুড়া</span>, <span className="text-emerald-600 dark:text-emerald-400 font-bold underline cursor-pointer" onClick={() => setSearch("খুলনা")}>খুলনা</span>) — সাথে সাথে ৪টি বাস কোম্পানি ও ছাড়ার পূর্ণাঙ্গ শিডিউল চলে আসবে।
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedDistrictSchedule("কক্সবাজার");
                    setSearch("কক্সবাজার");
                  }}
                  className="shrink-0 text-emerald-700 dark:text-emerald-300 font-bold hover:underline cursor-pointer text-xs"
                >
                  কক্সবাজার শিডিউল দেখুন ➔
                </button>
              </div>
            )}

            {/* ROW 3: TIMELY DEPARTURE RADAR PILLS (সুসজ্জিত ও পরিচ্ছন্ন টাইমলাইন) */}
            <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-amber-500" />
                  <span>{lang === "bn" ? "ঘণ্টা অনুযায়ী শিডিউল ও লাইভ রাডার:" : "Hourly Radar & Schedule:"}</span>
                </span>

                {hourlyFilter !== "all" && (
                  <button
                    onClick={() => setHourlyFilter("all")}
                    className="text-[11px] text-emerald-600 dark:text-emerald-400 hover:underline font-bold cursor-pointer"
                  >
                    {lang === "bn" ? "সব সময় দেখুন (রিসেট)" : "Reset to All"}
                  </button>
                )}
              </div>

              {/* Clean, perfectly spaced time selector */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none text-xs font-bold">
                <button
                  onClick={() => setHourlyFilter("all")}
                  className={`px-3 py-1.5 rounded-xl whitespace-nowrap transition-all border cursor-pointer ${
                    hourlyFilter === "all"
                      ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 shadow-2xs border-zinc-900 dark:border-zinc-100"
                      : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 border-zinc-200 dark:bg-zinc-800 dark:border-zinc-700 dark:text-zinc-300"
                  }`}
                >
                  {lang === "bn" ? "সারাদিন (সব)" : "All Day"}
                </button>

                <button
                  onClick={() => setHourlyFilter("live_now")}
                  className={`px-3 py-1.5 rounded-xl whitespace-nowrap transition-all border flex items-center gap-1.5 cursor-pointer ${
                    hourlyFilter === "live_now"
                      ? "bg-rose-600 text-white border-rose-600 shadow-md shadow-rose-600/20"
                      : "bg-rose-50 text-rose-700 hover:bg-rose-100 border-rose-200 dark:bg-rose-950/40 dark:border-rose-900 dark:text-rose-300"
                  }`}
                >
                  <span className="h-2 w-2 rounded-full bg-rose-500 animate-ping" />
                  <span>{lang === "bn" ? "🔴 লাইভ চলমান" : "🔴 Live Cruising"}</span>
                </button>

                <button
                  onClick={() => setHourlyFilter("8")}
                  className={`px-3 py-1.5 rounded-xl whitespace-nowrap transition-all border cursor-pointer ${
                    hourlyFilter === "8"
                      ? "bg-emerald-600 text-white border-emerald-600 shadow-2xs"
                      : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 border-zinc-200 dark:bg-zinc-800 dark:border-zinc-700 dark:text-zinc-300"
                  }`}
                >
                  ☀️ সকাল ০৮:০০ (১৩)
                </button>

                <button
                  onClick={() => setHourlyFilter("9")}
                  className={`px-3 py-1.5 rounded-xl whitespace-nowrap transition-all border cursor-pointer ${
                    hourlyFilter === "9"
                      ? "bg-emerald-600 text-white border-emerald-600 shadow-2xs"
                      : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 border-zinc-200 dark:bg-zinc-800 dark:border-zinc-700 dark:text-zinc-300"
                  }`}
                >
                  ☀️ সকাল ০৯:০০ (১০)
                </button>

                <button
                  onClick={() => setHourlyFilter("14")}
                  className={`px-3 py-1.5 rounded-xl whitespace-nowrap transition-all border cursor-pointer ${
                    hourlyFilter === "14"
                      ? "bg-emerald-600 text-white border-emerald-600 shadow-2xs"
                      : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 border-zinc-200 dark:bg-zinc-800 dark:border-zinc-700 dark:text-zinc-300"
                  }`}
                >
                  দুপুর ০২:০০ (৫)
                </button>

                {/* HIGHLIGHTED PRIME 8 PM & 9 PM COACHES */}
                <button
                  onClick={() => setHourlyFilter("20")}
                  className={`px-3.5 py-1.5 rounded-xl whitespace-nowrap transition-all border flex items-center gap-1.5 cursor-pointer font-black ${
                    hourlyFilter === "20"
                      ? "bg-amber-500 text-stone-950 border-amber-400 shadow-md shadow-amber-500/25 ring-2 ring-amber-400/50"
                      : "bg-amber-500/10 hover:bg-amber-500/20 text-amber-700 dark:text-amber-300 border-amber-400/30"
                  }`}
                >
                  <span>🌙 রাত ০৮:০০ টার বাস</span>
                  <span className="text-[10px] bg-amber-400/30 text-amber-900 dark:text-amber-200 px-1.5 py-0.2 rounded-full font-mono">
                    ১৯টি
                  </span>
                </button>

                <button
                  onClick={() => setHourlyFilter("21")}
                  className={`px-3.5 py-1.5 rounded-xl whitespace-nowrap transition-all border flex items-center gap-1.5 cursor-pointer font-black ${
                    hourlyFilter === "21"
                      ? "bg-amber-500 text-stone-950 border-amber-400 shadow-md shadow-amber-500/25 ring-2 ring-amber-400/50"
                      : "bg-amber-500/10 hover:bg-amber-500/20 text-amber-700 dark:text-amber-300 border-amber-400/30"
                  }`}
                >
                  <span>🌙 রাত ০৯:০০ টার বাস</span>
                  <span className="text-[10px] bg-amber-400/30 text-amber-900 dark:text-amber-200 px-1.5 py-0.2 rounded-full font-mono">
                    ১৫টি
                  </span>
                </button>

                <button
                  onClick={() => setHourlyFilter("22")}
                  className={`px-3 py-1.5 rounded-xl whitespace-nowrap transition-all border cursor-pointer ${
                    hourlyFilter === "22"
                      ? "bg-emerald-600 text-white border-emerald-600 shadow-2xs"
                      : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 border-zinc-200 dark:bg-zinc-800 dark:border-zinc-700 dark:text-zinc-300"
                  }`}
                >
                  🌙 রাত ১০:০০ (৫)
                </button>

                <button
                  onClick={() => setHourlyFilter("23")}
                  className={`px-3 py-1.5 rounded-xl whitespace-nowrap transition-all border cursor-pointer ${
                    hourlyFilter === "23"
                      ? "bg-emerald-600 text-white border-emerald-600 shadow-2xs"
                      : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 border-zinc-200 dark:bg-zinc-800 dark:border-zinc-700 dark:text-zinc-300"
                  }`}
                >
                  🌙 রাত ১১:০০ (৪)
                </button>
              </div>

              {/* Hourly Explanation Notice */}
              {hourlyFilter === "20" && (
                <div className="rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-300 dark:border-amber-800 p-2.5 text-xs text-amber-900 dark:text-amber-200 flex items-center gap-2">
                  <span className="text-sm">🌙</span>
                  <span>
                    <strong>রাত ০৮:০০ টার নাইট কোচ শিডিউল:</strong> এই সময়ে ১৯টি প্রিমিয়াম স্লিপার ও এসি চেয়ার কোচ ঢাকা ও বিভাগীয় শহরগুলো থেকে ছেড়ে যাচ্ছে।
                  </span>
                </div>
              )}

              {hourlyFilter === "21" && (
                <div className="rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-300 dark:border-amber-800 p-2.5 text-xs text-amber-900 dark:text-amber-200 flex items-center gap-2">
                  <span className="text-sm">🌙</span>
                  <span>
                    <strong>রাত ০৯:০০ টার নাইট কোচ শিডিউল:</strong> এই সময়ে ১৫টি দূরপাল্লার এক্সপ্রেস কোচ টার্মিনাল ত্যাগ করছে।
                  </span>
                </div>
              )}
            </div>

            {/* ROW 4: ACTIVE FILTER CHIPS (IF ANY FILTER IS ACTIVE) */}
            {(selectedOperatorFilter !== "all" || selectedCityFilter !== "all" || hourlyFilter !== "all" || directionFilter !== "all" || search) && (
              <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800 flex flex-wrap items-center gap-2 text-xs">
                <span className="text-zinc-400 font-bold text-[11px]">সক্রিয় ফিল্টার:</span>
                {directionFilter !== "all" && (
                  <span className="inline-flex items-center gap-1 bg-zinc-100 dark:bg-zinc-800 px-2.5 py-0.5 rounded-full text-zinc-700 dark:text-zinc-300 font-bold">
                    {directionFilter === "UP" ? "⬆️ ঢাকা থেকে (আপ)" : "⬇️ ঢাকায় ফেরা (ডাউন)"}
                    <button onClick={() => setDirectionFilter("all")} className="hover:text-rose-500 cursor-pointer">✕</button>
                  </span>
                )}
                {selectedOperatorFilter !== "all" && (
                  <span className="inline-flex items-center gap-1 bg-emerald-100 dark:bg-emerald-950 px-2.5 py-0.5 rounded-full text-emerald-800 dark:text-emerald-300 font-bold">
                    অপারেটর: {operatorList.find(o => o.operatorCode === selectedOperatorFilter)?.operatorBn || selectedOperatorFilter}
                    <button onClick={() => setSelectedOperatorFilter("all")} className="hover:text-rose-500 cursor-pointer">✕</button>
                  </span>
                )}
                {selectedCityFilter !== "all" && (
                  <span className="inline-flex items-center gap-1 bg-rose-100 dark:bg-rose-950 px-2.5 py-0.5 rounded-full text-rose-800 dark:text-rose-300 font-bold">
                    গন্তব্য: {selectedCityFilter}
                    <button onClick={() => setSelectedCityFilter("all")} className="hover:text-rose-500 cursor-pointer">✕</button>
                  </span>
                )}
                {hourlyFilter !== "all" && (
                  <span className="inline-flex items-center gap-1 bg-amber-100 dark:bg-amber-950 px-2.5 py-0.5 rounded-full text-amber-800 dark:text-amber-300 font-bold">
                    সময়: {hourlyFilter === "live_now" ? "🔴 লাইভ চলমান" : hourlyFilter === "20" ? "🌙 রাত ৮টা" : hourlyFilter === "21" ? "🌙 রাত ৯টা" : `${hourlyFilter}:০০`}
                    <button onClick={() => setHourlyFilter("all")} className="hover:text-rose-500 cursor-pointer">✕</button>
                  </span>
                )}
                {search && (
                  <span className="inline-flex items-center gap-1 bg-zinc-100 dark:bg-zinc-800 px-2.5 py-0.5 rounded-full text-zinc-700 dark:text-zinc-300 font-bold">
                    সার্চ: &quot;{search}&quot;
                    <button onClick={() => setSearch("")} className="hover:text-rose-500 cursor-pointer">✕</button>
                  </span>
                )}

                <button
                  onClick={() => {
                    setDirectionFilter("all");
                    setSelectedOperatorFilter("all");
                    setSelectedCityFilter("all");
                    setHourlyFilter("all");
                    setSearch("");
                  }}
                  className="text-[11px] font-bold text-rose-500 hover:underline cursor-pointer ml-auto"
                >
                  সকল ফিল্টার মুছুন
                </button>
              </div>
            )}
          </div>

          {/* DYNAMIC CONTEXT BANNER */}
          <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/70 p-3.5 text-xs text-emerald-950 dark:border-emerald-900/40 dark:bg-emerald-950/30 dark:text-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-ping" />
              <span>
                {scheduleMode === "window" ? (
                  lang === "bn" ? (
                    <>
                      <strong>LIVE হাইওয়ে ট্র্যাকিং সক্রিয়:</strong> বাংলাদেশ সময় ({currentTimeStr || "লাইভ"}) অনুযায়ী চলমান ও পরবর্তী বাসগুলো সাজানো। যেকোনো বাসের উপর ক্লিক করে মহাসড়কের লাইভ চেকপয়েন্ট ও গতি দেখুন।
                    </>
                  ) : (
                    <>
                      <strong>LIVE Highway Telemetry Active:</strong> Synced with Bangladesh Standard Time ({currentTimeStr || "LIVE"}). Click any coach card to view highway waypoints, speed & live route progress.
                    </>
                  )
                ) : (
                  <>
                    <strong>পূর্ণাঙ্গ ২৪ ঘণ্টার মাস্টার শিডিউল:</strong> দেশের আন্তঃজেলা মহাসড়কের প্রতিটি ট্রিপ সময়ানুযায়ী সাজানো। নির্দিষ্ট সময়ের বাস দেখতে উপরের ফিল্টার ব্যবহার করুন।
                  </>
                )}
              </span>
            </div>
            <span className="shrink-0 font-bold bg-white dark:bg-zinc-900 px-2.5 py-1 rounded-lg border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300">
              {sortedTrips.length} {lang === "bn" ? "টি বাস তালিকাভুক্ত" : "Buses Listed"}
            </span>
          </div>

          {/* 1. TABLE VIEW: HIGHWAY COACH DISPATCH SHEET */}
          {viewMode === "table" && (
            <div className="rounded-3xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900 overflow-hidden shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-zinc-200 bg-stone-100/90 text-stone-700 uppercase tracking-wider dark:border-zinc-800 dark:bg-stone-900/90 dark:text-stone-300">
                      <th className="py-3 px-3.5 font-black">{lang === "bn" ? "কোচ নম্বর" : "Coach No"}</th>
                      <th className="py-3 px-3.5 font-black">
                        {lang === "bn" ? "বাস অপারেটর" : "Bus Operator"}
                      </th>
                      <th className="py-3 px-3.5 font-black">{lang === "bn" ? "যাত্রা ও অভিমুখ (আপ/ডাউন)" : "Route & Direction"}</th>
                      <th className="py-3 px-3.5 font-black">{lang === "bn" ? "কোচের ধরন ও মডেল" : "Coach Type"}</th>
                      <th className="py-3 px-3.5 font-black">{lang === "bn" ? "ছাড়ার সময়সূচি" : "Departure"}</th>
                      <th className="py-3 px-3.5 font-black">{lang === "bn" ? "মহাসড়কে বর্তমান পয়েন্ট ও গতি" : "Highway Location & Speed"}</th>
                      <th className="py-3 px-3.5 font-black text-amber-800 dark:text-amber-400 bg-amber-50/50 dark:bg-amber-950/20">
                        {lang === "bn" ? "🎫 টিকিট ভাড়া" : "Fare"}
                      </th>
                      <th className="py-3 px-3.5 font-black text-right">{lang === "bn" ? "লাইভ রুট" : "Track"}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/60">
                    {sortedTrips.length > 0 ? (
                      sortedTrips.map(({ trip, liveState }) => (
                        <tr
                          key={trip.id}
                          onClick={() => setSelectedBusForModal({ trip, liveState })}
                          className="hover:bg-emerald-50/40 dark:hover:bg-emerald-950/20 transition-colors group cursor-pointer"
                        >
                          {/* 1. Coach ID */}
                          <td className="py-3.5 px-3.5 font-mono font-black text-emerald-700 dark:text-emerald-400 whitespace-nowrap">
                            <span className="hover:underline flex items-center gap-1.5">
                              <Bus className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                              <span>{trip.coachNumber}</span>
                            </span>
                            <span className="block text-[10px] text-zinc-400 font-normal pl-5">
                              {trip.regPlateNumber}
                            </span>
                          </td>

                          {/* 2. Operator Brand */}
                          <td className="py-3.5 px-3.5">
                            <div className="flex items-center gap-2.5">
                              <BusOperatorLogo
                                size="md"
                                operatorCode={trip.operatorCode}
                                operatorName={trip.operatorBn}
                              />
                              <div>
                                <span className="font-black text-zinc-900 dark:text-zinc-100 block">
                                  {lang === "bn" ? trip.operatorBn : trip.operatorEn}
                                </span>
                                <span className="text-[10px] text-zinc-500 font-mono">
                                  হটলাইন: {trip.hotline}
                                </span>
                              </div>
                            </div>
                          </td>

                          {/* 3. Route & Direction */}
                          <td className="py-3.5 px-3.5">
                            <div className="flex items-center gap-1.5 font-bold text-zinc-900 dark:text-zinc-100">
                              <span className="text-emerald-700 dark:text-emerald-300">
                                {trip.originCityBn}
                              </span>
                              <ArrowRight className="h-3 w-3 text-zinc-400" />
                              <span className="text-rose-700 dark:text-rose-300">
                                {trip.destinationCityBn}
                              </span>
                            </div>
                            <span
                              className={`inline-block mt-0.5 text-[9px] font-black px-1.5 py-0.5 rounded-sm ${
                                trip.direction === "UP"
                                  ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800"
                                  : "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border border-amber-200 dark:border-amber-800"
                              }`}
                            >
                              {trip.direction === "UP" ? "⬆️ আপ ট্রিপ (ঢাকা ➔ জেলা)" : "⬇️ ডাউন ট্রিপ (জেলা ➔ ঢাকা)"}
                            </span>
                          </td>

                          {/* 4. Coach Model */}
                          <td className="py-3.5 px-3.5">
                            <span className="font-bold text-zinc-800 dark:text-zinc-200 block text-[11px]">
                              {trip.coachTypeBn}
                            </span>
                            <span className="text-[10px] text-zinc-400 block truncate max-w-[150px]">
                              {trip.vehicleModel}
                            </span>
                          </td>

                          {/* 5. Scheduled Departure & Live Badge */}
                          <td className="py-3.5 px-3.5 whitespace-nowrap">
                            <span className="font-mono font-black text-sm text-zinc-900 dark:text-zinc-100 block flex items-center gap-1.5">
                              <span className="text-[11px] bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-300 px-1.5 py-0.5 rounded border border-amber-300 dark:border-amber-800">
                                {trip.departureHour24 >= 19 ? "🌙 রাত" : trip.departureHour24 >= 12 ? "☀️ দুপুর" : "🌅 সকাল"}
                              </span>
                              <span>{trip.scheduledDepartureTime}</span>
                            </span>
                            <span
                              className={`inline-block mt-0.5 text-[10px] font-bold px-2 py-0.5 rounded-full border ${liveState.statusColor}`}
                            >
                              {liveState.statusBadgeBn}
                            </span>
                          </td>

                          {/* 6. Live Location & Speed */}
                          <td className="py-3.5 px-3.5">
                            <div className="flex items-center gap-1 text-[11px] font-bold text-zinc-900 dark:text-zinc-100">
                              <MapPin className="h-3.5 w-3.5 text-rose-500 shrink-0" />
                              <span className="truncate max-w-[180px]">{liveState.currentLocationBn}</span>
                            </div>
                            {liveState.currentSpeedKmH > 0 ? (
                              <div className="flex items-center gap-1.5 mt-0.5 text-[10px] text-zinc-500">
                                <Gauge className="h-3 w-3 text-emerald-600" />
                                <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400">
                                  {liveState.currentSpeedKmH} কিমি/ঘণ্টা
                                </span>
                                <span>• {liveState.progressPercent}% সম্পন্ন</span>
                              </div>
                            ) : (
                              <span className="text-[10px] text-zinc-400 font-mono block mt-0.5">
                                পরবর্তী স্টপ: {liveState.nextStopBn}
                              </span>
                            )}
                          </td>

                          {/* 7. Ticket Fare */}
                          <td className="py-3.5 px-3.5 whitespace-nowrap bg-amber-50/20 dark:bg-amber-950/10">
                            <span className="font-mono font-black text-sm text-amber-700 dark:text-amber-400 block">
                              {trip.fareBn}
                            </span>
                            <span className="text-[9px] text-zinc-400">প্রতি সিট</span>
                          </td>

                          {/* 8. Live Track Action */}
                          <td className="py-3.5 px-3.5 text-right whitespace-nowrap">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedBusForModal({ trip, liveState });
                              }}
                              className="inline-flex items-center gap-1 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:hover:bg-emerald-900 dark:text-emerald-300 px-3 py-1 text-xs font-bold transition-all shadow-2xs border border-emerald-300 dark:border-emerald-800 cursor-pointer"
                            >
                              <Route className="h-3 w-3 text-emerald-600" />
                              <span>{lang === "bn" ? "লাইভ রুট" : "Route"}</span>
                              <ChevronRight className="h-3 w-3" />
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={8} className="py-12 text-center text-zinc-500">
                          {lang === "bn"
                            ? "কোনো বাস শিডিউল পাওয়া যায়নি। অনুগ্রহ করে ফিল্টার পরিবর্তন করুন।"
                            : "No bus schedules found matching your filters."}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 2. GRID CARDS VIEW: EXPRESS HIGHWAY BOARDING PASS & JOURNEY CARDS */}
          {viewMode === "grid" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {sortedTrips.map(({ trip, liveState }) => (
                <div
                  key={trip.id}
                  onClick={() => setSelectedBusForModal({ trip, liveState })}
                  className="rounded-3xl border border-zinc-200/90 bg-white p-5 shadow-xs hover:border-emerald-500/80 hover:shadow-xl dark:border-zinc-800 dark:bg-zinc-900 transition-all flex flex-col justify-between space-y-4 cursor-pointer relative overflow-hidden group"
                >
                  <div className="space-y-3.5">
                    {/* Top Operator Header */}
                    <div className="flex items-start justify-between gap-2 border-b border-zinc-100 pb-3 dark:border-zinc-800">
                      <div className="flex items-center gap-2.5">
                        <BusOperatorLogo
                          size="md"
                          operatorCode={trip.operatorCode}
                          operatorName={trip.operatorBn}
                        />
                        <div>
                          <h3 className="font-black text-sm text-zinc-900 dark:text-zinc-100">
                            {lang === "bn" ? trip.operatorBn : trip.operatorEn}
                          </h3>
                          <span className="text-[10px] text-zinc-400 font-mono">
                            {trip.coachNumber} • {trip.regPlateNumber}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-col items-end gap-1">
                        <span
                          className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border whitespace-nowrap ${liveState.statusColor}`}
                        >
                          {liveState.statusBadgeBn}
                        </span>
                        <span
                          className={`text-[9px] font-black px-2 py-0.5 rounded-full ${
                            trip.direction === "UP"
                              ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800"
                              : "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border border-amber-300 dark:border-amber-800"
                          }`}
                        >
                          {trip.direction === "UP" ? "⬆️ আপ ট্রিপ" : "⬇️ ডাউন ট্রিপ"}
                        </span>
                      </div>
                    </div>

                    {/* Highway Journey Route Track */}
                    <div className="rounded-2xl bg-stone-50 dark:bg-stone-900/60 p-3.5 space-y-2.5 border border-stone-200/80 dark:border-stone-800">
                      {/* Origin & Destination Nodes */}
                      <div className="flex items-center justify-between text-xs font-black">
                        <div className="flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400">
                          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
                          <span>{trip.originCityBn}</span>
                        </div>
                        <span className="text-[10px] font-mono text-zinc-400 bg-white dark:bg-zinc-800 px-2 py-0.5 rounded-full border border-zinc-200 dark:border-zinc-700">
                          {trip.durationTextBn}
                        </span>
                        <div className="flex items-center gap-1.5 text-rose-700 dark:text-rose-400">
                          <span>🏁</span>
                          <span>{trip.destinationCityBn}</span>
                        </div>
                      </div>

                      {/* Animated Road Track Strip */}
                      <div className="relative py-1">
                        <div className="h-2 w-full rounded-full bg-stone-800 overflow-hidden relative flex items-center px-1">
                          {/* Road center dash stripe */}
                          <div className="h-0.5 w-full animate-road-stripe opacity-60" />
                        </div>
                        {/* Bus marker moving along track */}
                        <div
                          className="absolute -top-1 transition-all duration-500 flex items-center"
                          style={{
                            left: `${Math.min(Math.max(liveState.progressPercent, 4), 92)}%`,
                            transform: "translateX(-50%)",
                          }}
                        >
                          <span className="text-xs filter drop-shadow">🚌</span>
                        </div>
                      </div>

                      {/* Terminals & Departure Timing */}
                      <div className="flex items-center justify-between text-[11px] text-zinc-500 pt-1 border-t border-stone-200/60 dark:border-stone-800">
                        <span className="truncate max-w-[130px]">
                          ছাড়বে: <strong className="text-zinc-800 dark:text-zinc-200 font-mono font-black bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-300 px-1.5 py-0.5 rounded border border-amber-300 dark:border-amber-800">{trip.scheduledDepartureTime}</strong>
                        </span>
                        <span className="truncate max-w-[140px] text-right font-mono text-[10px] text-zinc-400">
                          {trip.corridorNameBn}
                        </span>
                      </div>
                    </div>

                    {/* Highway Speedometer & Waypoint Progress Bar */}
                    <div className="rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 p-3 space-y-2 border border-zinc-150 dark:border-zinc-800">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5">
                          <Gauge className="h-3.5 w-3.5 text-emerald-600" />
                          <span>হাইওয়ে গতি:</span>
                          <strong className="font-mono text-zinc-900 dark:text-white">
                            {liveState.currentSpeedKmH > 0 ? `${liveState.currentSpeedKmH} কিমি/ঘণ্টা` : "স্ট্যান্ডবাই"}
                          </strong>
                        </span>
                        <span className="font-mono text-[10px] font-black text-emerald-700 dark:text-emerald-400">
                          {liveState.progressPercent}% সম্পন্ন
                        </span>
                      </div>

                      {/* Progress Bar */}
                      <div className="h-1.5 w-full rounded-full bg-zinc-200 dark:bg-zinc-700 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-teal-500 to-amber-500 transition-all duration-300"
                          style={{ width: `${liveState.progressPercent}%` }}
                        />
                      </div>
                    </div>

                    {/* Current Location & Next Station */}
                    <div className="text-xs space-y-1 text-zinc-600 dark:text-zinc-300">
                      <p className="flex items-start gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-rose-500 shrink-0 mt-0.5" />
                        <span className="truncate">
                          <strong>বর্তমান অবস্থান:</strong> {liveState.currentLocationBn}
                        </span>
                      </p>
                      <p className="text-[11px] text-zinc-500 pl-5 flex items-center gap-1">
                        <Coffee className="h-3 w-3 text-amber-500 shrink-0" />
                        <span><strong>পরবর্তী বিরতি / স্টপ:</strong> {liveState.nextStopBn} ({liveState.etaNextStopBn})</span>
                      </p>
                    </div>

                    {/* Vehicle Model & Class */}
                    <div className="text-[10px] text-zinc-400 flex items-center justify-between border-t border-zinc-100 dark:border-zinc-800 pt-2 font-mono">
                      <span>{trip.coachTypeBn}</span>
                      <span>{trip.vehicleModel}</span>
                    </div>
                  </div>

                  {/* Card Bottom: Fare & Direct Action Buttons */}
                  <div
                    className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between gap-2"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div>
                      <span className="text-[10px] text-zinc-400 block font-bold">টিকিট ভাড়া</span>
                      <strong className="font-mono font-black text-base text-amber-700 dark:text-amber-400">
                        {trip.fareBn}
                      </strong>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <a
                        href={`tel:${trip.driverPhone}`}
                        title="কাউন্টার / সুপারভাইজারকে কল করুন"
                        className="rounded-xl border border-zinc-200 hover:border-emerald-400 bg-zinc-50 hover:bg-emerald-50 dark:bg-zinc-800 dark:hover:bg-emerald-950 text-zinc-700 dark:text-zinc-300 hover:text-emerald-700 p-2 text-xs font-bold transition-all inline-flex items-center justify-center cursor-pointer"
                      >
                        <Phone className="h-3.5 w-3.5 text-emerald-600" />
                      </a>

                      <button
                        onClick={() => setSelectedBusForModal({ trip, liveState })}
                        className="rounded-xl border border-emerald-300 hover:border-emerald-500 bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950 dark:hover:bg-emerald-900 text-emerald-800 dark:text-emerald-300 px-3 py-1.5 text-xs font-bold transition-all cursor-pointer flex items-center gap-1"
                      >
                        <Route className="h-3 w-3 text-emerald-600" />
                        <span>রুট ও গতি</span>
                      </button>

                      <a
                        href={trip.onlineBookingUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700 transition-all shadow-2xs inline-flex items-center gap-1 cursor-pointer"
                      >
                        <span>টিকিট</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      
      
      {/* 5. TAB: TOP TOURIST TRAVEL PLACES BUSES */}
      {activeTab === "travel_places" && (
        <div className="mx-auto max-w-7xl space-y-6 animate-fade-in">
          {/* Hero Header */}
          <div className="rounded-3xl bg-linear-to-r from-rose-950 via-zinc-900 to-indigo-950 text-white p-6 sm:p-8 shadow-xl relative overflow-hidden border border-rose-500/20 hover:border-rose-500/40 transition-all duration-500">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-rose-400 via-indigo-300 to-transparent animate-beam-shimmer pointer-events-none" />
            <div className="pointer-events-none absolute -top-16 -right-16 h-72 w-72 rounded-full bg-rose-500/20 blur-3xl animate-aurora-glow" />
            <div className="pointer-events-none absolute bottom-0 left-1/4 h-56 w-56 rounded-full bg-indigo-500/15 blur-3xl animate-pulse-subtle" />
            <div className="relative z-10 max-w-3xl space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-rose-200 backdrop-blur-md">
                <Compass className="h-4 w-4 text-rose-300 animate-spin-slow" />
                <span>{lang === "bn" ? "ভ্রমণ গন্তব্য স্পেশাল বাস সার্ভিস" : "Top Tourist Destinations Bus Directory"}</span>
              </div>
              <h2 className="text-xl sm:text-3xl font-black tracking-tight">
                {lang === "bn"
                  ? "বাংলাদেশের শীর্ষ ৮ পর্যটন স্থানের সেরা ও জনপ্রিয় বাস সার্ভিস"
                  : "Top 3 Bus Services for Bangladesh’s Best 8 Travel Destinations"}
              </h2>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                {lang === "bn"
                  ? "কক্সবাজারের লাক্সারি স্লিপার কোচ থেকে সাজেক-খাগড়াছড়ির বাস, কিংবা সিলেটের শ্রীমঙ্গল চা বাগান — প্রতিটি আকর্ষণীয় ভ্রমণ স্থানের শীর্ষ ৩ বাস কোম্পানি, টিকিট ভাড়া, ঢাকা বোর্ডিং পয়েন্ট ও হেল্পলাইন।"
                  : "Discover the top 3 verified bus operators, luxury sleeper and AC coaches, fares, boarding counters, and booking hotlines for all major tourist spots across Bangladesh."}
              </p>
            </div>
          </div>

          {/* Tourist Places Grid (8 Destinations) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {TOP_TOURIST_TRAVEL_PLACES.map((place) => (
              <div
                key={place.id}
                className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 sm:p-6 shadow-sm hover:shadow-xl hover:border-rose-500/40 transition-all flex flex-col justify-between space-y-5"
              >
                <div className="space-y-4">
                  {/* Card Header */}
                  <div className="flex items-start justify-between gap-3 border-b border-zinc-100 dark:border-zinc-800 pb-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-black text-zinc-900 dark:text-zinc-100">
                          {place.icon} {place.nameBn}
                        </span>
                        <span className="text-xs text-zinc-400 font-mono hidden sm:inline">({place.nameEn})</span>
                      </div>
                      <p className="text-[11px] text-zinc-500 mt-1 line-clamp-1">
                        {place.taglineBn}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="inline-block bg-zinc-100 dark:bg-zinc-800 px-2.5 py-1 rounded-xl text-xs font-mono font-black text-zinc-800 dark:text-zinc-200">
                        {place.distanceKm} কিমি • {place.estTravelTimeBn}
                      </span>
                    </div>
                  </div>

                  {/* Highlights / Attractions */}
                  <div>
                    <div className="text-[11px] font-black uppercase text-zinc-400 tracking-wider mb-1.5">
                      {lang === "bn" ? "প্রধান আকর্ষণ ও স্থানসমূহ" : "Key Attractions"}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {place.keyAttractions.map((att, idx) => (
                        <span
                          key={idx}
                          className="text-[11px] font-bold bg-zinc-50 dark:bg-zinc-800/80 text-zinc-700 dark:text-zinc-300 px-2 py-0.5 rounded-lg border border-zinc-200 dark:border-zinc-700"
                        >
                          📍 {att}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Boarding Point in Dhaka */}
                  <div className="rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 p-3 text-xs flex items-center justify-between gap-2 border border-zinc-100 dark:border-zinc-800">
                    <span className="text-zinc-500 dark:text-zinc-400 font-bold shrink-0">
                      {lang === "bn" ? "ঢাকার প্রধান বোর্ডিং:" : "Dhaka Boarding:"}
                    </span>
                    <span className="font-bold text-zinc-800 dark:text-zinc-200 text-right truncate">
                      {place.popularBoardingDhaka}
                    </span>
                  </div>

                  {/* Top 3 Bus Companies */}
                  <div className="space-y-2.5">
                    <div className="text-xs font-black text-zinc-900 dark:text-zinc-100 flex items-center justify-between">
                      <span className="flex items-center gap-1.5">
                        <Bus className="h-3.5 w-3.5 text-rose-600" />
                        <span>{lang === "bn" ? "শীর্ষ ৩ সেরা বাস অপারেটর" : "Top 3 Bus Operators"}</span>
                      </span>
                      <span className="text-[10px] text-zinc-400">
                        ভাড়া ও শিডিউল ভেরিফাইড
                      </span>
                    </div>

                    <div className="space-y-2">
                      {place.topOperators.map((bus, idx) => (
                        <div
                          key={idx}
                          className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:border-emerald-500/50 transition-colors"
                        >
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 text-[10px] font-black">
                                {idx + 1}
                              </span>
                              <span className="text-xs font-black text-zinc-900 dark:text-zinc-100">
                                {bus.nameBn}
                              </span>
                              <span className="text-[10px] text-zinc-400 font-mono hidden sm:inline">
                                ({bus.nameEn})
                              </span>
                              {bus.badgeBn && (
                                <span className="text-[9px] font-black bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 px-1.5 py-0.2 rounded-md">
                                  {bus.badgeBn}
                                </span>
                              )}
                            </div>
                            <div className="text-[11px] text-zinc-500 dark:text-zinc-400 flex flex-wrap gap-x-2">
                              <span>🚌 {bus.coachTypeBn}</span>
                              <span>•</span>
                              <span>⏰ {bus.schedulesSnippetBn}</span>
                            </div>
                          </div>

                          <div className="flex items-center sm:flex-col sm:items-end justify-between shrink-0 gap-1 border-t sm:border-t-0 pt-1.5 sm:pt-0 border-zinc-100 dark:border-zinc-800">
                            <span className="text-xs font-mono font-black text-emerald-700 dark:text-emerald-400">
                              {bus.fareRangeBn}
                            </span>
                            <div className="flex items-center gap-1.5">
                              {bus.counterHelpline && (
                                <a
                                  href={"tel:" + bus.counterHelpline}
                                  className="inline-flex items-center gap-1 text-[11px] font-bold text-zinc-600 dark:text-zinc-300 hover:text-emerald-600 bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 rounded-lg cursor-pointer"
                                  title="কাউন্টার হটলাইন"
                                >
                                  <Phone className="h-2.5 w-2.5" />
                                  <span>{bus.counterHelpline}</span>
                                </a>
                              )}
                              {bus.bookingUrl && (
                                <a
                                  href={bus.bookingUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-[11px] font-black text-white bg-emerald-600 hover:bg-emerald-700 px-2 py-0.5 rounded-lg shadow-xs cursor-pointer"
                                >
                                  <span>ই-টিকিট</span>
                                  <ExternalLink className="h-2.5 w-2.5" />
                                </a>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer action to filter radar */}
                <div className="border-t border-zinc-100 dark:border-zinc-800 pt-3 flex items-center justify-between gap-2">
                  <span className="text-[11px] text-zinc-500 italic">
                    💡 প্রধান বোর্ডিং: {place.popularBoardingDhaka.split(" ")[0]}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setToCity(place.nameBn.split(" ")[0]);
                      setActiveTab("live_tracking");
                      window.scrollTo({ top: 300, behavior: "smooth" });
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-600 dark:text-rose-400 hover:text-rose-700 bg-rose-50 dark:bg-rose-950/60 hover:bg-rose-100 px-3 py-1.5 rounded-xl border border-rose-200 dark:border-rose-900 transition-colors cursor-pointer"
                  >
                    <span>এই রুটের লাইভ বাস দেখুন</span>
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 6. TAB: ALL 64 DISTRICTS TOP 3 POPULAR BUS SERVICES DIRECTORY */}
      {activeTab === "all_districts" && (
        <div className="mx-auto max-w-7xl space-y-6 animate-fade-in">
          {/* Hero Header */}
          <div className="rounded-3xl bg-linear-to-r from-indigo-950 via-zinc-900 to-emerald-950 text-white p-6 sm:p-8 shadow-xl relative overflow-hidden border border-indigo-500/20 hover:border-indigo-500/40 transition-all duration-500">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-indigo-400 via-emerald-300 to-transparent animate-beam-shimmer pointer-events-none" />
            <div className="pointer-events-none absolute -top-16 -right-16 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl animate-aurora-glow" />
            <div className="pointer-events-none absolute bottom-0 left-1/4 h-56 w-56 rounded-full bg-emerald-500/15 blur-3xl animate-pulse-subtle" />
            <div className="relative z-10 max-w-3xl space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-indigo-200 backdrop-blur-md">
                <MapPin className="h-4 w-4 text-indigo-300" />
                <span>{lang === "bn" ? "জাতীয় বাস নেটওয়ার্ক ডিরেক্টরি" : "National 64-District Bus Directory"}</span>
              </div>
              <h2 className="text-xl sm:text-3xl font-black tracking-tight">
                {lang === "bn"
                  ? "বাংলাদেশের সকল ৬৪ জেলার শীর্ষ ৩ জনপ্রিয় বাস কোম্পানি ও শিডিউল"
                  : "Top 3 Verified Bus Operators for All 64 Districts in Bangladesh"}
              </h2>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                {lang === "bn"
                  ? "দেশের যেকোনো জেলায় ভ্রমণের জন্য সবচেয়ে বিশ্বস্ত ৩টি বাস সার্ভিস, তাদের এসি/নন-এসি টিকিট ভাড়া, ঢাকার প্রধান কাউন্টার ও বোর্ডের ঠিকানা এবং সরাসরি হটলাইন নম্বর।"
                  : "Comprehensive directory covering the top 3 interdistrict bus operators for every single district in Bangladesh with fares, counter hotlines, and route quick-access."}
              </p>
            </div>
          </div>

          {/* Division Filter Tabs & Search Bar */}
          <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 sm:p-5 shadow-xs space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              {/* Division Badges */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
                {BUS_DIVISIONS.map((div) => (
                  <button
                    key={div.id}
                    onClick={() => setSelectedDivisionTab(div.nameBn === "সকল ৬৪ জেলা" ? "all" : div.nameBn)}
                    className={"rounded-xl px-3 py-1.5 text-xs font-black transition-all cursor-pointer whitespace-nowrap " +
                      ((selectedDivisionTab === "all" && div.id === "all") ||
                      selectedDivisionTab === div.nameBn
                        ? "bg-indigo-600 text-white shadow-xs"
                        : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300")
                    }
                  >
                    {div.nameBn}
                  </button>
                ))}
              </div>

              {/* District Search Box */}
              <div className="relative min-w-[240px]">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-400" />
                <input
                  type="text"
                  value={districtSearchQuery}
                  onChange={(e) => setDistrictSearchQuery(e.target.value)}
                  placeholder={lang === "bn" ? "জেলা বা বাস কোম্পানির নাম খুঁজুন..." : "Search district or bus operator..."}
                  className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/80 py-1.5 pl-8 pr-3 text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                {districtSearchQuery && (
                  <button
                    onClick={() => setDistrictSearchQuery("")}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
                  >
                    <X className="h-3 w-3" />
                  </button>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-zinc-500 border-t border-zinc-100 dark:border-zinc-800 pt-2">
              <span>
                প্রদর্শিত হচ্ছে: <strong className="text-zinc-800 dark:text-zinc-200 font-black">{filteredDistrictsForTab.length}</strong> টি জেলা
              </span>
              <span className="text-[11px] text-zinc-400">
                প্রতিটি জেলার শীর্ষ ৩টি বাছাইকৃত পরিবহন কোম্পানি
              </span>
            </div>
          </div>

          {/* 64 Districts Grid (Showing Top 3 Companies for Each) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredDistrictsForTab.map((dist) => {
              const top3Companies = dist.companies.slice(0, 3);
              return (
                <div
                  key={dist.districtId}
                  className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 shadow-xs hover:shadow-lg hover:border-indigo-500/40 transition-all flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3.5">
                    {/* Header */}
                    <div className="flex items-start justify-between gap-2 border-b border-zinc-100 dark:border-zinc-800 pb-2.5">
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-base font-black text-zinc-900 dark:text-zinc-100">
                            {dist.districtNameBn}
                          </span>
                          <span className="text-xs text-zinc-400 font-mono">({dist.districtNameEn})</span>
                        </div>
                        <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950 px-2 py-0.5 rounded-full inline-block mt-0.5">
                          {dist.divisionBn} বিভাগ
                        </span>
                      </div>
                      <span className="text-[10px] font-mono font-bold text-zinc-500 bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 rounded-lg shrink-0">
                        {dist.distanceKm} কিমি • {dist.estTravelTimeBn}
                      </span>
                    </div>

                    {/* Dhaka Boarding Point */}
                    <div className="text-[11px] text-zinc-600 dark:text-zinc-400 bg-zinc-50 dark:bg-zinc-800/50 p-2 rounded-xl flex items-center gap-1.5">
                      <MapPin className="h-3 w-3 text-indigo-500 shrink-0" />
                      <span className="truncate">
                        <strong>বোর্ডিং:</strong> {dist.popularBoardingDhaka}
                      </span>
                    </div>

                    {/* Top 3 Bus Operators */}
                    <div className="space-y-2">
                      <div className="text-[10px] font-black uppercase text-zinc-400 tracking-wider">
                        শীর্ষ ৩ জনপ্রিয় বাস সার্ভিস:
                      </div>
                      {top3Companies.map((c, idx) => (
                        <div
                          key={idx}
                          className="rounded-xl border border-zinc-100 dark:border-zinc-800/80 bg-zinc-50/60 dark:bg-zinc-800/40 p-2.5 space-y-1 hover:border-indigo-300 dark:hover:border-indigo-800 transition-colors"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-1.5">
                              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300 text-[9px] font-black shrink-0">
                                {idx + 1}
                              </span>
                              <span className="text-xs font-bold text-zinc-900 dark:text-zinc-100">
                                {c.nameBn}
                              </span>
                              <span className="text-[10px] text-zinc-400 font-mono hidden sm:inline">
                                ({c.nameEn})
                              </span>
                            </div>
                            <span className="text-xs font-mono font-black text-emerald-700 dark:text-emerald-400 shrink-0">
                              {c.fareRangeBn}
                            </span>
                          </div>

                          <div className="flex items-center justify-between text-[10px] text-zinc-500 pt-0.5">
                            <span className="truncate">
                              {c.busTypeBn}
                            </span>
                            {c.counterHelpline && (
                              <a
                                href={"tel:" + c.counterHelpline}
                                className="inline-flex items-center gap-1 font-bold text-indigo-600 dark:text-indigo-400 hover:underline shrink-0 ml-1"
                              >
                                <Phone className="h-2.5 w-2.5" />
                                <span>{c.counterHelpline}</span>
                              </a>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Filter action button */}
                  <div className="border-t border-zinc-100 dark:border-zinc-800 pt-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        setToCity(dist.districtNameBn);
                        setActiveTab("live_tracking");
                        window.scrollTo({ top: 300, behavior: "smooth" });
                      }}
                      className="w-full inline-flex items-center justify-center gap-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:text-white hover:bg-indigo-600 dark:hover:bg-indigo-600 bg-indigo-50 dark:bg-indigo-950/60 py-1.5 rounded-xl border border-indigo-200 dark:border-indigo-900 transition-colors cursor-pointer"
                    >
                      <Bus className="h-3 w-3" />
                      <span>{dist.districtNameBn}-এর লাইভ বাস শিডিউল দেখুন</span>
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 5. TAB: DHAKA CITY LOCAL BUSES & FARES */}
      {activeTab === "dhaka_local" && (
        <div className="mx-auto max-w-7xl space-y-6 animate-fade-in">
          <DhakaLocalBusFinder />
        </div>
      )}

      {/* 6. TAB 2: BRIDGE & EXPRESSWAY TOLL PLAZAS LIVE QUEUES & RATES */}
      {activeTab === "tolls" && (
        <div className="mx-auto max-w-7xl space-y-8 animate-fade-in">
          {/* Toll Hero Banner */}
          <div className="rounded-3xl bg-linear-to-r from-amber-950 via-zinc-900 to-emerald-950 text-white p-6 sm:p-8 shadow-xl relative overflow-hidden border border-amber-500/20 hover:border-amber-500/40 transition-all duration-500">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-amber-400 via-emerald-300 to-transparent animate-beam-shimmer pointer-events-none" />
            <div className="pointer-events-none absolute -top-16 -right-16 h-72 w-72 rounded-full bg-amber-500/20 blur-3xl animate-aurora-glow" />
            <div className="pointer-events-none absolute bottom-0 left-1/4 h-56 w-56 rounded-full bg-emerald-500/15 blur-3xl animate-pulse-subtle" />
            <div className="relative z-10 max-w-3xl space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-amber-200 backdrop-blur-md">
                <Radio className="h-4 w-4 text-amber-300 animate-pulse" />
                <span>{lang === "bn" ? "টোল প্লাজা ও এক্সপ্রেসওয়ে রিয়েল-টাইম সার্ভিস" : "Toll Plaza & Expressway Real-Time Service"}</span>
              </div>

              <h2 className="text-xl sm:text-3xl font-black tracking-tight">
                {lang === "bn" ? "সেতু ও এক্সপ্রেসওয়ে টোল প্লাজা লাইভ কিউ" : "Bridge & Expressway Toll Plaza Live Queue"}
              </h2>

              <p className="text-xs sm:text-sm text-amber-100/90 leading-relaxed">
                {lang === "bn"
                  ? "পদ্মা সেতু ও যমুনা সেতু টোল প্লাজায় ইটিসি (ETC FastPass) ও নগদ লেনের লাইভ অপেক্ষার সময় এবং অফিশিয়াল দূরপাল্লার টোল রেট।"
                  : "Live wait times for Padma & Jamuna Bridge toll plazas with ETC FastPass vs Cash lane comparison."}
              </p>

              <div className="pt-2 flex flex-wrap gap-2 text-xs font-bold text-amber-200">
                <span className="bg-white/10 px-3 py-1 rounded-full">{lang === "bn" ? "✓ পদ্মা ও যমুনা টোল প্লাজা কিউ" : "✓ Padma & Jamuna Toll Queue"}</span>
                <span className="bg-white/10 px-3 py-1 rounded-full">{lang === "bn" ? "✓ ইটিসি ফাস্টপাস আরএফআইডি লেন" : "✓ ETC FastPass RFID Lanes"}</span>
                <span className="bg-white/10 px-3 py-1 rounded-full">{lang === "bn" ? "✓ দূরপাল্লার বাস ও যানবাহনের টোল চার্ট" : "✓ Bus & Vehicle Toll Rates"}</span>
              </div>
            </div>
          </div>

          {/* Toll Sub-Tab Switcher */}
          <div className="flex items-center gap-2 border-b border-zinc-200 pb-3 dark:border-zinc-800">
            <button
              onClick={() => setTollSubTab("toll-live")}
              className={`flex items-center gap-2 rounded-2xl px-4 py-2 text-xs font-black transition-all cursor-pointer ${
                tollSubTab === "toll-live"
                  ? "bg-amber-600 text-white shadow-xs"
                  : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
              }`}
            >
              <Radio className="h-3.5 w-3.5 animate-pulse text-amber-300" />
              <span>{lang === "bn" ? "টোল প্লাজা লাইভ কিউ ও ট্রাফিক" : "Live Toll Queue & Delays"}</span>
            </button>

            <button
              onClick={() => setTollSubTab("rate-chart")}
              className={`flex items-center gap-2 rounded-2xl px-4 py-2 text-xs font-black transition-all cursor-pointer ${
                tollSubTab === "rate-chart"
                  ? "bg-amber-600 text-white shadow-xs"
                  : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
              }`}
            >
              <Coins className="h-3.5 w-3.5 text-amber-300" />
              <span>{lang === "bn" ? "অফিসিয়াল টোল রেট চার্ট" : "Official Toll Rates"}</span>
            </button>
          </div>

          {/* Sub-tab: Toll Live Queues */}
          {tollSubTab === "toll-live" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {TOLL_PLAZAS_LIVE.map((plaza) => (
                <div
                  key={plaza.facilityId}
                  className="rounded-3xl border border-zinc-200/90 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2 border-b border-zinc-100 pb-2.5 dark:border-zinc-800">
                      <div>
                        <h4 className="font-black text-sm text-zinc-900 dark:text-zinc-100">
                          {plaza.facilityNameBn}
                        </h4>
                        <span className="text-[10px] text-zinc-400 font-bold block mt-0.5">
                          {plaza.tollPlazaSideBn}
                        </span>
                      </div>
                      <span className="rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 px-2.5 py-0.5 text-[10px] font-black">
                        {plaza.cashWaitMinutes <= 5 ? "স্বাভাবিক" : "মাঝারি কিউ"}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 bg-zinc-50 dark:bg-zinc-800/60 p-2.5 rounded-2xl text-center">
                      <div className="border-r border-zinc-200 dark:border-zinc-700 pr-2">
                        <span className="text-[10px] text-zinc-500 font-bold block">নগদ লেন কিউ</span>
                        <p className="text-base font-black text-amber-700 dark:text-amber-400 font-mono mt-0.5">
                          {plaza.cashWaitMinutes} মিনিট
                        </p>
                      </div>
                      <div>
                        <span className="text-[10px] text-zinc-500 font-bold block">ইটিসি লেন</span>
                        <p className="text-base font-black text-emerald-600 dark:text-emerald-400 font-mono mt-0.5">
                          {plaza.etcRfidWaitMinutes} মিনিট
                        </p>
                      </div>
                    </div>

                    <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                      💡 <strong>আপডেট:</strong> {plaza.trafficConditionBn}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800 text-[11px] text-zinc-500 flex items-center justify-between">
                    <span>সক্রিয় লেন: {plaza.openLanesCount}/{plaza.totalLanesCount}টি</span>
                    <span>হেল্পলাইন: {plaza.controlRoomHelpline}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Sub-tab: Toll Rate Chart */}
          {tollSubTab === "rate-chart" && (
            <div className="rounded-3xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900 shadow-xs space-y-4">
              <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
                {bangladeshTollFacilities.map((fac) => (
                  <button
                    key={fac.id}
                    onClick={() => setSelectedFacilityId(fac.id)}
                    className={`rounded-xl px-4 py-2 text-xs font-black transition-all whitespace-nowrap cursor-pointer ${
                      selectedFacilityId === fac.id
                        ? "bg-amber-600 text-white shadow-xs"
                        : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
                    }`}
                  >
                    {fac.nameBn}
                  </button>
                ))}
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-zinc-200 bg-zinc-50 text-zinc-500 uppercase tracking-wider dark:border-zinc-800 dark:bg-zinc-800/60">
                      <th className="py-2.5 px-3 font-bold">যানবাহনের শ্রেণি</th>
                      <th className="py-2.5 px-3 font-bold">টোল হার (৳)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                    {activeFacility.rates.map((rate, idx) => (
                      <tr key={idx} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/40">
                        <td className="py-2.5 px-3 font-bold text-zinc-800 dark:text-zinc-200">
                          {rate.vehicleTypeBn}
                        </td>
                        <td className="py-2.5 px-3 font-mono font-black text-amber-700 dark:text-amber-400">
                          ৳ {typeof rate.rateTk === "number" ? rate.rateTk.toLocaleString("bn-BD") : rate.rateTk}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 7. TAB 3: TERMINALS & BRTA FARES */}
      {activeTab === "terminals_fares" && (
        <div className="mx-auto max-w-5xl space-y-6 animate-fade-in">
          {/* Central Terminal Directory */}
          <div className="rounded-3xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900 shadow-xs space-y-4">
            <div className="flex items-center gap-3 border-b border-zinc-100 dark:border-zinc-800 pb-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-700 text-white shadow-md">
                <Building className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-black text-zinc-900 dark:text-zinc-100">
                  {lang === "bn" ? "ঢাকার কেন্দ্রীয় দূরপাল্লার বাস টার্মিনাল ডিরেক্টরি" : "Central Intercity Bus Terminals in Dhaka"}
                </h3>
                <p className="text-xs text-zinc-500 mt-0.5">
                  {lang === "bn"
                    ? "যেখান থেকে দেশের বিভিন্ন জেলা ও বিভাগে দূরপাল্লার বাস ছেড়ে যায়।"
                    : "Major gateways connecting Dhaka with districts across Bangladesh."}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-2xl border border-zinc-150 bg-zinc-50/70 p-4 dark:border-zinc-800 dark:bg-zinc-850 space-y-2">
                <span className="font-black text-zinc-900 dark:text-white block text-sm">
                  {lang === "bn" ? "১. গাবতলী কেন্দ্রীয় বাস টার্মিনাল" : "1. Gabtoli Central Terminal"}
                </span>
                <p className="text-[11px] text-zinc-500 leading-relaxed">
                  {lang === "bn"
                    ? "উত্তরবঙ্গ ও দক্ষিণবঙ্গমুখী বাস (রাজশাহী, বগুড়া, রংপুর, দিনাজপুর, যশোর, কুষ্টিয়া, ফরিদপুর)।"
                    : "North Bengal and South-West routes."}
                </p>
                <a
                  href="tel:02-9002220"
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-emerald-700 dark:text-emerald-400 pt-1 hover:underline"
                >
                  <Phone className="h-3 w-3 text-emerald-600" />
                  <span>02-9002220</span>
                </a>
              </div>

              <div className="rounded-2xl border border-zinc-150 bg-zinc-50/70 p-4 dark:border-zinc-800 dark:bg-zinc-850 space-y-2">
                <span className="font-black text-zinc-900 dark:text-white block text-sm">
                  {lang === "bn" ? "২. সায়েদাবাদ কেন্দ্রীয় বাস টার্মিনাল" : "2. Sayedabad Central Terminal"}
                </span>
                <p className="text-[11px] text-zinc-500 leading-relaxed">
                  {lang === "bn"
                    ? "চট্টগ্রাম, কক্সবাজার, সিলেট ও পদ্মা সেতু হয়ে দক্ষিণাঞ্চলের (বরিশাল, খুলনা, পটুয়াখালী) বাস।"
                    : "Chattogram, Sylhet and Southern routes via Padma Bridge."}
                </p>
                <a
                  href="tel:02-7541221"
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-emerald-700 dark:text-emerald-400 pt-1 hover:underline"
                >
                  <Phone className="h-3 w-3 text-emerald-600" />
                  <span>02-7541221</span>
                </a>
              </div>

              <div className="rounded-2xl border border-zinc-150 bg-zinc-50/70 p-4 dark:border-zinc-800 dark:bg-zinc-850 space-y-2">
                <span className="font-black text-zinc-900 dark:text-white block text-sm">
                  {lang === "bn" ? "৩. মহাখালী কেন্দ্রীয় বাস টার্মিনাল" : "3. Mohakhali Central Terminal"}
                </span>
                <p className="text-[11px] text-zinc-500 leading-relaxed">
                  {lang === "bn"
                    ? "ময়মনসিংহ, টাঙ্গাইল, নেত্রকোণা, জামালপুর, শেরপুর ও সিলেট রুটের বাস।"
                    : "Mymensingh, Tangail, Netrokona, Jamalpur and Sylhet routes."}
                </p>
                <a
                  href="tel:02-9883526"
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-emerald-700 dark:text-emerald-400 pt-1 hover:underline"
                >
                  <Phone className="h-3 w-3 text-emerald-600" />
                  <span>02-9883526</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 8. INTERACTIVE BUS HIGHWAY JOURNEY & ROUTE TIMELINE MODAL */}
      {selectedBusForModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between border-b border-zinc-100 pb-4 dark:border-zinc-800">
              <div className="flex items-center gap-3">
                <BusOperatorLogo
                  size="lg"
                  operatorCode={selectedBusForModal.trip.operatorCode}
                  operatorName={selectedBusForModal.trip.operatorBn}
                />
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-black text-lg text-zinc-900 dark:text-white">
                      {selectedBusForModal.trip.operatorBn}
                    </span>
                    <span className="font-mono font-bold text-xs bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 px-2.5 py-0.5 rounded-full border border-emerald-300 dark:border-emerald-800">
                      {selectedBusForModal.trip.coachNumber}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-500 mt-0.5 font-mono">
                    {selectedBusForModal.trip.vehicleModel} • {selectedBusForModal.trip.regPlateNumber}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setSelectedBusForModal(null)}
                className="rounded-full p-2 text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Route & Direction Spotlight (Highway Road corridor) */}
            <div className="rounded-2xl bg-gradient-to-r from-emerald-50 via-teal-50 to-amber-50 dark:from-stone-900 dark:via-zinc-900 dark:to-emerald-950/60 p-4 border border-emerald-200/80 dark:border-emerald-800 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-zinc-500 font-bold block">প্রারম্ভিক টার্মিনাল</span>
                  <p className="font-black text-sm text-emerald-900 dark:text-emerald-200">
                    🟢 {selectedBusForModal.trip.originCityBn}
                  </p>
                  <span className="text-[11px] text-zinc-600 dark:text-zinc-400">
                    {selectedBusForModal.trip.originTerminalBn}
                  </span>
                </div>

                <div className="text-center px-2">
                  <span
                    className={`inline-block text-[10px] font-black px-2.5 py-0.5 rounded-full shadow-2xs ${
                      selectedBusForModal.trip.direction === "UP"
                        ? "bg-emerald-600 text-white"
                        : "bg-amber-600 text-white"
                    }`}
                  >
                    {selectedBusForModal.trip.direction === "UP" ? "⬆️ আপ ট্রিপ (ঢাকা ➔ জেলা)" : "⬇️ ডাউন ট্রিপ (জেলা ➔ ঢাকা)"}
                  </span>
                  <ArrowRight className="h-4 w-4 text-emerald-600 mx-auto mt-1" />
                  <span className="text-[10px] text-zinc-500 dark:text-zinc-400 block font-mono mt-0.5 font-bold">
                    {selectedBusForModal.trip.durationTextBn}
                  </span>
                </div>

                <div className="text-right">
                  <span className="text-[10px] text-zinc-500 font-bold block">গন্তব্য টার্মিনাল</span>
                  <p className="font-black text-sm text-rose-900 dark:text-rose-200">
                    🏁 {selectedBusForModal.trip.destinationCityBn}
                  </p>
                  <span className="text-[11px] text-zinc-600 dark:text-zinc-400">
                    {selectedBusForModal.trip.destinationTerminalBn}
                  </span>
                </div>
              </div>

              {/* Live Status & Speed Bar */}
              <div className="pt-2 border-t border-emerald-200/80 dark:border-emerald-800/80 flex items-center justify-between text-xs">
                <span className="font-bold flex items-center gap-1.5 text-zinc-800 dark:text-zinc-200">
                  <MapPin className="h-3.5 w-3.5 text-rose-500 shrink-0" />
                  <span>বর্তমান অবস্থান:</span>
                  <strong className="text-emerald-800 dark:text-emerald-300 font-bold">
                    {selectedBusForModal.liveState.currentLocationBn}
                  </strong>
                </span>

                <div className="flex items-center gap-1.5 font-mono">
                  <Gauge className="h-3.5 w-3.5 text-emerald-600" />
                  <span className="font-black text-emerald-700 dark:text-emerald-400">
                    {selectedBusForModal.liveState.currentSpeedKmH > 0
                      ? `${selectedBusForModal.liveState.currentSpeedKmH} কিমি/ঘণ্টা`
                      : "স্ট্যান্ডবাই"}
                  </span>
                </div>
              </div>
            </div>

            {/* Checkpoint Progression Trail */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-black uppercase text-stone-600 dark:text-stone-300 tracking-wider flex items-center gap-1.5">
                  <Route className="h-3.5 w-3.5 text-emerald-600" />
                  <span>মহাসড়ক চেকপয়েন্ট ও জার্নি প্রগ্রেস:</span>
                </h4>
                <span className="text-[10px] font-mono font-bold text-emerald-700 dark:text-emerald-400">
                  {selectedBusForModal.liveState.progressPercent}% সম্পন্ন
                </span>
              </div>

              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-3 bg-zinc-50/50 dark:bg-zinc-800/30 max-h-56 overflow-y-auto">
                {selectedBusForModal.trip.checkpoints.map((chk, i) => {
                  const isCurrent =
                    i === selectedBusForModal.liveState.passedCheckpointsCount - 1 &&
                    selectedBusForModal.liveState.status !== "ARRIVED" &&
                    selectedBusForModal.liveState.status !== "SCHEDULED";
                  const isPassed =
                    i < selectedBusForModal.liveState.passedCheckpointsCount ||
                    selectedBusForModal.liveState.status === "ARRIVED";

                  return (
                    <div key={i} className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`h-3 w-3 rounded-full flex items-center justify-center shrink-0 ${
                            isCurrent
                              ? "bg-rose-500 ring-4 ring-rose-200 dark:ring-rose-900 animate-pulse"
                              : isPassed
                              ? "bg-emerald-500 text-white"
                              : "bg-zinc-300 dark:bg-zinc-700"
                          }`}
                        />
                        <span
                          className={`${
                            isCurrent
                              ? "font-black text-rose-600 dark:text-rose-400"
                              : isPassed
                              ? "font-bold text-zinc-800 dark:text-zinc-200"
                              : "text-zinc-400"
                          }`}
                        >
                          {chk.nameBn}
                        </span>
                      </div>

                      <span className="font-mono text-[10px] text-zinc-400 shrink-0">
                        {isCurrent ? "📍 বর্তমান পয়েন্ট" : `${chk.kmMark} km`}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Amenities & Contact */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-800 space-y-1.5">
                <span className="font-bold text-zinc-700 dark:text-zinc-300 block">
                  বাসের সুবিধাসমূহ:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {selectedBusForModal.trip.amenities.map((am, i) => (
                    <span
                      key={i}
                      className="bg-white dark:bg-zinc-700 text-zinc-700 dark:text-zinc-200 text-[10px] font-bold px-2 py-0.5 rounded-md border border-zinc-200 dark:border-zinc-600"
                    >
                      ✓ {am}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-800 space-y-1.5">
                <span className="font-bold text-zinc-700 dark:text-zinc-300 block">
                  কাউন্টার / সুপারভাইজার যোগাযোগ:
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={`tel:${selectedBusForModal.trip.driverPhone}`}
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-300 dark:border-emerald-800 px-3 py-1.5 rounded-xl hover:bg-emerald-100 transition-colors"
                  >
                    <Phone className="h-3.5 w-3.5 text-emerald-600" />
                    <span>কল: {selectedBusForModal.trip.driverPhone}</span>
                  </a>
                  <span className="text-[10px] font-mono text-zinc-500">
                    হটলাইন: {selectedBusForModal.trip.hotline}
                  </span>
                </div>
              </div>
            </div>

            {/* Modal Bottom CTA */}
            <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-zinc-400 block font-bold">টিকিট মূল্য</span>
                <strong className="font-mono font-black text-lg text-amber-700 dark:text-amber-400">
                  {selectedBusForModal.trip.fareBn}
                </strong>
                <span className="text-[10px] text-zinc-400 block">সিট প্রতি</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSelectedBusForModal(null)}
                  className="rounded-xl bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 px-4 py-2 text-xs font-bold text-zinc-700 dark:text-zinc-300 transition-colors cursor-pointer"
                >
                  বন্ধ করুন
                </button>

                <a
                  href={selectedBusForModal.trip.onlineBookingUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-black text-white hover:bg-emerald-700 transition-colors shadow-md inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Ticket className="h-4 w-4" />
                  <span>টিকিট কাটুন</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
