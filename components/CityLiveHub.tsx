// components/CityLiveHub.tsx
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useLanguage } from "./LanguageContext";
import {
  Moon,
  Car,
  Siren,
  MessageSquarePlus,
  PhoneCall,
  Clock,
  Navigation,
  Send,
  ThumbsUp,
  MapPin,
  Train,
  Phone,
  ArrowRight,
  ShieldAlert,
  Flame,
  Hospital,
  ChevronRight,
  AlertTriangle,
  Plane,
  PlaneTakeoff,
  PlaneLanding,
  Search,
  Ticket,
  ExternalLink,
} from "lucide-react";
import {
  AirportCode,
  airportMetaMap,
  airportTransitGuide,
  getLiveFlights,
  getFlightStatusBadge,
  FlightInfo,
} from "@/lib/flightData";
import {
  sampleCricketMatches,
  sampleFootballMatches,
} from "@/lib/sportsData";

interface RouteTraffic {
  id: string;
  roadNameBn: string;
  roadNameEn: string;
  status: "clear" | "moderate" | "heavy";
  statusTextBn: string;
  statusTextEn: string;
  updatedMinsAgo: number;
  tipBn: string;
  tipEn: string;
}

interface CommunityNotice {
  id: string;
  author: string;
  area: string;
  banglaArea: string;
  message: string;
  category: "traffic" | "electricity" | "crowd" | "offer" | "holiday";
  timeAgo: string;
  upvotes: number;
}

export function CityLiveHub() {
  const { lang } = useLanguage();
  const [activeTab, setActiveTab] = useState<"night" | "traffic" | "emergency" | "notices" | "flights" | "sports">("night");
  const [sportsSubTab, setSportsSubTab] = useState<"cricket" | "football">("cricket");

  // Flight State
  const [flightAirport, setFlightAirport] = useState<AirportCode>("DAC");
  const [flightDirection, setFlightDirection] = useState<"departure" | "arrival">("departure");
  const [flightSector, setFlightSector] = useState<"all" | "international" | "domestic">("all");
  const [flightSearch, setFlightSearch] = useState("");

  // Traffic State
  const [routes, setRoutes] = useState<RouteTraffic[]>([
    {
      id: "rt-metro",
      roadNameBn: "🚊 মেট্রোরেল (উত্তরা ⇋ মতিঝিল)",
      roadNameEn: "Metro Rail MRT Line-6",
      status: "clear",
      statusTextBn: "🟢 জ্যামমুক্ত ও দ্রুত চলাচল",
      statusTextEn: "Fast & Smooth (Every 6m)",
      updatedMinsAgo: 4,
      tipBn: "সবচেয়ে দ্রুত যাতায়াতের জন্য মেট্রোরেল ব্যবহার করুন।",
      tipEn: "Fastest way across Dhaka right now.",
    },
    {
      id: "rt-mirpur",
      roadNameBn: "🚗 মিরপুর রোড (মিরপুর ১০ ⇋ সায়েন্সল্যাব)",
      roadNameEn: "Mirpur Road",
      status: "moderate",
      statusTextBn: "🟡 মাঝারি ট্রাফিক (ধীরগতি)",
      statusTextEn: "Moderate Slow Traffic",
      updatedMinsAgo: 10,
      tipBn: "আসাদগেট ও কলাবাগানে সিগন্যালে কিছুটা অপেক্ষা করতে হবে।",
      tipEn: "Expect 5-10m delay at Asadgate.",
    },
    {
      id: "rt-kazi-nazrul",
      roadNameBn: "🚙 কাজী নজরুল ইসলাম এভিনিউ (বাংলামোটর ⇋ শাহবাগ)",
      roadNameEn: "Kazi Nazrul Islam Ave",
      status: "clear",
      statusTextBn: "🟢 স্বাভাবিক গতি",
      statusTextEn: "Normal Flow",
      updatedMinsAgo: 6,
      tipBn: "শাহবাগ মোড় পার হতে সময় লাগছে ২ মিনিট।",
      tipEn: "Smooth movement near Shahbagh.",
    },
    {
      id: "rt-progoti",
      roadNameBn: "🚗 প্রগতি সরণি (কুড়িল বিশ্বরোড ⇋ রামপুরা)",
      roadNameEn: "Progoti Shoroni",
      status: "heavy",
      statusTextBn: "🔴 ভারী যানজট",
      statusTextEn: "Heavy Congestion",
      updatedMinsAgo: 12,
      tipBn: "বাড্ডা মোড়ে দীর্ঘ সিগন্যাল, সম্ভব হলে হাতিরঝিল দিয়ে যান।",
      tipEn: "Avoid Badda junction if possible.",
    },
    {
      id: "rt-hatirjheel",
      roadNameBn: "🌊 হাতিরঝিল ওয়াটার ট্যাক্সি ও চক্রাকার বাস",
      roadNameEn: "Hatirjheel Water Taxi",
      status: "clear",
      statusTextBn: "🟢 দ্রুত ও নিয়মিত সার্ভিস",
      statusTextEn: "Fast & Regular Boats",
      updatedMinsAgo: 5,
      tipBn: "এফডিসি থেকে রামপুরা যেতে বোট ছাড়ছে প্রতি ১০ মিনিটে।",
      tipEn: "Boats running every 10 minutes.",
    },
  ]);
  const [selectedRoad, setSelectedRoad] = useState("");
  const [userStatus, setUserStatus] = useState<"clear" | "moderate" | "heavy">("moderate");
  const [trafficToast, setTrafficToast] = useState(false);

  // Notices State
  const [notices, setNotices] = useState<CommunityNotice[]>([]);
  const [showNoticeModal, setShowNoticeModal] = useState(false);
  const [areaInput, setAreaInput] = useState("");
  const [messageInput, setMessageInput] = useState("");
  const [authorInput, setAuthorInput] = useState("");
  const [submittingNotice, setSubmittingNotice] = useState(false);
  const [noticeToast, setNoticeToast] = useState(false);

  useEffect(() => {
    fetch("/api/notices")
      .then((res) => res.json())
      .then((data) => setNotices(data.notices || []))
      .catch((err) => console.error(err));
  }, []);

  const handleReportTraffic = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRoad) return;

    setRoutes((prev) =>
      prev.map((r) =>
        r.id === selectedRoad
          ? {
              ...r,
              status: userStatus,
              statusTextBn:
                userStatus === "clear"
                  ? "🟢 জ্যামমুক্ত (লাইভ)"
                  : userStatus === "moderate"
                  ? "🟡 মাঝারি ট্রাফিক (লাইভ)"
                  : "🔴 ভারী যানজট (লাইভ)",
              statusTextEn: userStatus.toUpperCase(),
              updatedMinsAgo: 1,
            }
          : r
      )
    );
    setTrafficToast(true);
    setTimeout(() => setTrafficToast(false), 2500);
  };

  const handlePostNotice = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageInput.trim()) return;

    setSubmittingNotice(true);
    try {
      const res = await fetch("/api/notices", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          area: areaInput.trim() || "ঢাকা",
          message: messageInput.trim(),
          author: authorInput.trim() || "সচেতন নাগরিক",
          category: "crowd",
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setNotices(data.notices || []);
        setMessageInput("");
        setAreaInput("");
        setAuthorInput("");
        setShowNoticeModal(false);
        setNoticeToast(true);
        setTimeout(() => setNoticeToast(false), 2500);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSubmittingNotice(false);
    }
  };

  const handleNoticeUpvote = (id: string) => {
    setNotices((prev) =>
      prev.map((n) => (n.id === id ? { ...n, upvotes: n.upvotes + 1 } : n))
    );
  };

  const NIGHT_ITEMS = [
    {
      name: "লাজ ফার্মা কলাবাগান",
      nameEn: "Lazz Pharma Kalabagan",
      type: "💊 ২৪/৭ ফার্মেসি",
      area: "কলাবাগান, ঢাকা",
      slug: "lazz-pharma-kalabagan",
      desc: "সার্বক্ষণিক মডেল ফার্মেসি, জরুরি প্রেসক্রিপশন ও বেবি কেয়ার।",
      phone: "+880 1711-234567",
    },
    {
      name: "তামান্না ফার্মেসি",
      nameEn: "Tamanna Pharmacy",
      type: "💊 ২৪/৭ ফার্মেসি",
      area: "মিরপুর ১০ গোলচত্বর",
      slug: "tamanna-pharmacy-mirpur-10",
      desc: "মিরপুর ১০ মোড়ে ২৪ ঘণ্টা খোলা নির্ভরযোগ্য ওষুধের দোকান।",
      phone: "+880 1711-445566",
    },
    {
      name: "ঢাকা মেডিকেল কলেজ (DMCH)",
      nameEn: "Dhaka Medical College Hospital",
      type: "🏥 জরুরি ট্রমা কেয়ার",
      area: "বকশীবাজার, ঢাকা",
      slug: "dhaka-medical-college-hospital-dmch",
      desc: "জরুরি বিভাগ, ওটি ও ব্লাড ব্যাংক সার্বক্ষণিক সচল।",
      phone: "02-55165088",
    },
    {
      name: "স্কয়ার হাসপাতাল ইমার্জেন্সি",
      nameEn: "Square Hospital Emergency",
      type: "🏥 আইসিইউ ও ট্রমা",
      area: "পান্থপথ, ঢাকা",
      slug: "square-hospital-dhaka",
      desc: "২৪ ঘণ্টা লাইফ সাপোর্ট অ্যাম্বুলেন্স ও ক্রিটিক্যাল কেয়ার।",
      phone: "10616",
    },
    {
      name: "হাজী বিরিয়ানি নাজিরা বাজার",
      nameEn: "Haji Biryani",
      type: "🍲 গভীর রাতের খাবার",
      area: "নাজিরা বাজার, পুরান ঢাকা",
      slug: "haji-biryani-nazira-bazar",
      desc: "রাত ১:০০ টা পর্যন্ত খাঁটি সরিষার তেলের তাজা বিরিয়ানি।",
      phone: "01711-000000",
    },
  ];

  const liveFlights = getLiveFlights(flightAirport);
  const filteredFlights = liveFlights.filter((flight) => {
    if (flight.direction !== flightDirection) return false;
    if (flightSector !== "all" && flight.type !== flightSector) return false;
    if (flightSearch.trim()) {
      const q = flightSearch.toLowerCase();
      const match =
        flight.flightNumber.toLowerCase().includes(q) ||
        flight.originCity.toLowerCase().includes(q) ||
        flight.originCityBn.toLowerCase().includes(q) ||
        flight.destinationCity.toLowerCase().includes(q) ||
        flight.destinationCityBn.toLowerCase().includes(q) ||
        flight.airline.toLowerCase().includes(q) ||
        flight.airlineBn.toLowerCase().includes(q) ||
        flight.ticketPriceFormatted.includes(q);
      if (!match) return false;
    }
    return true;
  });

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-zinc-200/90 bg-white p-5 sm:p-7 shadow-xs dark:border-zinc-800 dark:bg-zinc-900">
        {/* Header & Clean Segmented Control */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-100 pb-5 dark:border-zinc-800">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-black tracking-wider uppercase text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full dark:bg-emerald-950 dark:text-emerald-300">
                {lang === "bn" ? "শহরের লাইভ সেবা ও রুট" : "Live City Pulse & Essentials"}
              </span>
            </div>
            <h2 className="text-lg sm:text-2xl font-black text-zinc-900 dark:text-zinc-50 mt-1">
              {lang === "bn" ? "লাইভ ট্রাফিক, ২৪/৭ সেবা ও জরুরি আপডেট" : "Real-time Traffic, 24/7 Places & Alerts"}
            </h2>
          </div>

          {/* Clean Segmented Tab Bar */}
          <div className="flex items-center gap-1 bg-zinc-100 p-1 rounded-2xl dark:bg-zinc-800 overflow-x-auto scrollbar-none self-start md:self-auto">
            <button
              onClick={() => setActiveTab("night")}
              className={`flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold whitespace-nowrap transition-all ${
                activeTab === "night"
                  ? "bg-white text-zinc-900 shadow-xs dark:bg-zinc-900 dark:text-white"
                  : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
              }`}
            >
              <Moon className="h-3.5 w-3.5 text-indigo-500" />
              <span>{lang === "bn" ? "🌙 রাত জাগা ঢাকা (২৪/৭)" : "Night 24/7"}</span>
            </button>

            <button
              onClick={() => setActiveTab("traffic")}
              className={`flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold whitespace-nowrap transition-all ${
                activeTab === "traffic"
                  ? "bg-white text-zinc-900 shadow-xs dark:bg-zinc-900 dark:text-white"
                  : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
              }`}
            >
              <Car className="h-3.5 w-3.5 text-amber-500" />
              <span>{lang === "bn" ? "🚦 লাইভ ট্রাফিক" : "Live Traffic"}</span>
            </button>

            <button
              onClick={() => setActiveTab("emergency")}
              className={`flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold whitespace-nowrap transition-all ${
                activeTab === "emergency"
                  ? "bg-white text-zinc-900 shadow-xs dark:bg-zinc-900 dark:text-white"
                  : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
              }`}
            >
              <Siren className="h-3.5 w-3.5 text-rose-500" />
              <span>{lang === "bn" ? "🚨 জরুরি হেল্পলাইন ৯৯৯" : "Emergency 999"}</span>
            </button>

            <button
              onClick={() => setActiveTab("notices")}
              className={`flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold whitespace-nowrap transition-all ${
                activeTab === "notices"
                  ? "bg-white text-zinc-900 shadow-xs dark:bg-zinc-900 dark:text-white"
                  : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
              }`}
            >
              <MessageSquarePlus className="h-3.5 w-3.5 text-blue-500" />
              <span>{lang === "bn" ? "📢 লাইভ নোটিশ" : "Live Notices"}</span>
            </button>

            <button
              onClick={() => setActiveTab("flights")}
              className={`flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold whitespace-nowrap transition-all ${
                activeTab === "flights"
                  ? "bg-white text-zinc-900 shadow-xs dark:bg-zinc-900 dark:text-white"
                  : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
              }`}
            >
              <Plane className="h-3.5 w-3.5 text-sky-500" />
              <span>{lang === "bn" ? "✈️ ঢাকা এয়ারপোর্ট ফ্লাইট" : "Airport Flights"}</span>
            </button>

            <button
              onClick={() => setActiveTab("sports")}
              className={`flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold whitespace-nowrap transition-all ${
                activeTab === "sports"
                  ? "bg-white text-zinc-900 shadow-xs dark:bg-zinc-900 dark:text-white"
                  : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
              }`}
            >
              <Flame className="h-3.5 w-3.5 text-rose-500 animate-pulse" />
              <span>{lang === "bn" ? "🏏 খেলাধুলা লাইভ" : "Live Sports"}</span>
            </button>
          </div>
        </div>

        {/* Quick Utility Shortcut Ribbon */}
        <div className="flex items-center gap-2 overflow-x-auto py-2.5 border-b border-zinc-100 dark:border-zinc-800 scrollbar-none text-xs">
          <span className="font-bold text-zinc-400 shrink-0 text-[11px]">অন্যান্য নাগরিক সেবা:</span>
          <Link
            href="/launches"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-cyan-50 hover:bg-cyan-100 text-cyan-900 border border-cyan-200 px-3 py-1 font-bold dark:bg-cyan-950/40 dark:border-cyan-800 dark:text-cyan-300 transition-colors shrink-0"
          >
            <span>🚢 সদরঘাট লঞ্চ ও কেবিন ভাড়া</span>
          </Link>
          <Link
            href="/gov-services"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 px-3 py-1 font-bold dark:bg-emerald-950/40 dark:border-emerald-800 dark:text-emerald-300 transition-colors shrink-0"
          >
            <span>🛂 পাসপোর্ট ও এনআইডি সরকারি ফি</span>
          </Link>
          <Link
            href="/hospitals"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-rose-50 hover:bg-rose-100 text-rose-900 border border-rose-200 px-3 py-1 font-bold dark:bg-rose-950/40 dark:border-rose-800 dark:text-rose-300 transition-colors shrink-0"
          >
            <span>🏥 সরকারি বিশেষায়িত হাসপাতাল ও ওপিডি</span>
          </Link>
          <Link
            href="/tolls"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 px-3 py-1 font-bold dark:bg-amber-950/40 dark:border-amber-800 dark:text-amber-300 transition-colors shrink-0"
          >
            <span>🌉 পদ্মা সেতু ও এক্সপ্রেসওয়ে টোল</span>
          </Link>
          <Link
            href="/airports"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-sky-50 hover:bg-sky-100 text-sky-900 border border-sky-200 px-3 py-1 font-bold dark:bg-sky-950/40 dark:border-sky-800 dark:text-sky-300 transition-colors shrink-0"
          >
            <span>✈️ ১৪টি বিমানবন্দর ও ফ্লাইট ভাড়া</span>
          </Link>
        </div>

        {/* TAB 1: NIGHT OWL & 24/7 ESSENTIALS */}
        {activeTab === "night" && (
          <div className="pt-6 space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-xs text-zinc-500">
                {lang === "bn"
                  ? "রাত ২টা বা ৩টায় জরুরি ওষুধ, আইসিইউ চিকিৎসা বা খাবারের জন্য সর্বদা খোলা স্থানসমূহ:"
                  : "Open all night for urgent medicine, tertiary emergency care, and late-night food:"}
              </p>
              <Link
                href="/search?openNow=true"
                className="text-xs font-bold text-indigo-600 hover:underline inline-flex items-center gap-1 dark:text-indigo-400"
              >
                <span>{lang === "bn" ? "সব ২৪/৭ স্পট দেখুন" : "View All 24/7 Spots"}</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {NIGHT_ITEMS.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-zinc-200/90 bg-zinc-50/60 p-4 flex flex-col justify-between hover:border-indigo-300 hover:bg-white dark:border-zinc-800 dark:bg-zinc-850 transition-all"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-md dark:bg-indigo-950 dark:text-indigo-300">
                        {item.type}
                      </span>
                      <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded dark:bg-emerald-950 dark:text-emerald-400">
                        সচল
                      </span>
                    </div>
                    <h3 className="font-bold text-sm text-zinc-900 dark:text-zinc-100">
                      {item.name}
                    </h3>
                    <p className="text-[11px] text-zinc-500">📍 {item.area}</p>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 pt-1 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <div className="mt-4 pt-2.5 border-t border-zinc-200/60 dark:border-zinc-750 flex items-center justify-between">
                    <a
                      href={`tel:${item.phone}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-zinc-700 hover:text-emerald-600 dark:text-zinc-300"
                    >
                      <Phone className="h-3.5 w-3.5 text-emerald-600" />
                      <span>{lang === "bn" ? "কল করুন" : "Call"}</span>
                    </a>
                    <Link
                      href={`/business/${item.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 hover:underline dark:text-indigo-400"
                    >
                      <span>{lang === "bn" ? "রুট ও সময়সূচি" : "Route & Hours"}</span>
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: LIVE TRAFFIC & TRANSIT CONDITIONS */}
        {activeTab === "traffic" && (
          <div className="pt-6 space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-xs text-zinc-500">
                {lang === "bn"
                  ? "বের হওয়ার আগে মূল রাস্তা ও মেট্রোরেলের লাইভ জ্যাম পরিস্থিতি দেখে নিন:"
                  : "Live congestion updates across major routes & metro rail:"}
              </p>
              <span className="text-[11px] font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full dark:bg-emerald-950 dark:text-emerald-400">
                প্রতি মিনিটে আপডেট
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {routes.map((r) => (
                <div
                  key={r.id}
                  className={`rounded-2xl border p-4 transition-all ${
                    r.status === "clear"
                      ? "border-emerald-200/80 bg-emerald-50/40 dark:border-emerald-900/40 dark:bg-emerald-950/20"
                      : r.status === "moderate"
                      ? "border-amber-200/80 bg-amber-50/40 dark:border-amber-900/40 dark:bg-amber-950/20"
                      : "border-rose-200/80 bg-rose-50/40 dark:border-rose-900/40 dark:bg-rose-950/20"
                  }`}
                >
                  <div className="flex items-start justify-between gap-1">
                    <h3 className="font-bold text-sm text-zinc-900 dark:text-zinc-100">
                      {lang === "bn" ? r.roadNameBn : r.roadNameEn}
                    </h3>
                    <span className="text-[10px] text-zinc-400 whitespace-nowrap">
                      {r.updatedMinsAgo}m ago
                    </span>
                  </div>

                  <p
                    className={`mt-1.5 text-xs font-black ${
                      r.status === "clear"
                        ? "text-emerald-700 dark:text-emerald-300"
                        : r.status === "moderate"
                        ? "text-amber-700 dark:text-amber-300"
                        : "text-rose-700 dark:text-rose-300"
                    }`}
                  >
                    {r.statusTextBn}
                  </p>

                  <p className="mt-2 text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed border-t border-zinc-100 dark:border-zinc-800 pt-2">
                    💡 {lang === "bn" ? r.tipBn : r.tipEn}
                  </p>
                </div>
              ))}
            </div>

            {/* Quick Report Strip */}
            <div className="mt-4 pt-4 border-t border-zinc-100 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-xs text-zinc-600 dark:text-zinc-400 font-medium">
                {lang === "bn" ? "আপনি এখন রাস্তায় আছেন? ১ ক্লিকে জ্যাম আপডেট দিন:" : "On the road? Share quick live traffic:"}
              </span>
              <form onSubmit={handleReportTraffic} className="flex flex-wrap items-center gap-2">
                <select
                  value={selectedRoad}
                  onChange={(e) => setSelectedRoad(e.target.value)}
                  className="rounded-xl border border-zinc-200 bg-white px-3 py-1.5 text-xs font-bold text-zinc-800 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                >
                  <option value="">{lang === "bn" ? "রাস্তা নির্বাচন..." : "Select Road..."}</option>
                  {routes.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.roadNameBn}
                    </option>
                  ))}
                </select>

                <select
                  value={userStatus}
                  onChange={(e) => setUserStatus(e.target.value as any)}
                  className="rounded-xl border border-zinc-200 bg-white px-3 py-1.5 text-xs font-bold text-zinc-800 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                >
                  <option value="clear">🟢 জ্যামমুক্ত</option>
                  <option value="moderate">🟡 মাঝারি</option>
                  <option value="heavy">🔴 ভারী জ্যাম</option>
                </select>

                <button
                  type="submit"
                  disabled={!selectedRoad}
                  className="rounded-xl bg-emerald-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-40 transition-all"
                >
                  {lang === "bn" ? "আপডেট" : "Submit"}
                </button>
              </form>
            </div>
            {trafficToast && (
              <div className="rounded-xl bg-emerald-600 p-2 text-center text-xs font-bold text-white">
                ✓ ট্রাফিক তথ্য আপডেট হয়েছে! ধন্যবাদ।
              </div>
            )}
          </div>
        )}

        {/* TAB 3: EMERGENCY HELPLINES 999 */}
        {activeTab === "emergency" && (
          <div className="pt-6 space-y-4">
            <div className="rounded-2xl bg-gradient-to-r from-rose-50 via-red-50 to-orange-50 border border-rose-200 p-5 dark:border-rose-900/40 dark:from-rose-950/30 dark:to-zinc-900">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-black uppercase text-rose-700 bg-rose-100 px-2 py-0.5 rounded-full dark:bg-rose-950 dark:text-rose-300">
                    জাতীয় সরকারি জরুরি সেবা
                  </span>
                  <h3 className="text-base sm:text-lg font-black text-zinc-900 dark:text-zinc-50">
                    পুলিশ, ফায়ার সার্ভিস বা অ্যাম্বুলেন্সের প্রয়োজনে তাৎক্ষণিক কল করুন
                  </h3>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400">
                    টোল-ফ্রি জাতীয় হেল্পলাইন ৯৯৯ যেকোনো সিম থেকে ২৪ ঘণ্টা সম্পূর্ণ বিনামূল্যে কাজ করে।
                  </p>
                </div>
                <a
                  href="tel:999"
                  className="shrink-0 inline-flex items-center justify-center gap-2 rounded-2xl bg-rose-600 px-6 py-3 text-sm font-black text-white shadow-md hover:bg-rose-700 active:scale-95 transition-all"
                >
                  <PhoneCall className="h-4 w-4" />
                  <span>জাতীয় জরুরি কল: ৯৯৯</span>
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <Link
                href="/search?category=hospital"
                className="rounded-2xl border border-zinc-200/90 bg-white p-4 hover:border-rose-300 dark:border-zinc-800 dark:bg-zinc-850 transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center dark:bg-rose-950/50">
                    <Hospital className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-xs sm:text-sm text-zinc-900 dark:text-zinc-100">
                      নিকটস্থ জরুরি হাসপাতাল
                    </h4>
                    <p className="text-[11px] text-zinc-500">আইসিইউ ও ট্রমা সেন্টার</p>
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 text-zinc-400 group-hover:text-rose-600 transition-colors" />
              </Link>

              <Link
                href="/search?category=police"
                className="rounded-2xl border border-zinc-200/90 bg-white p-4 hover:border-rose-300 dark:border-zinc-800 dark:bg-zinc-850 transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center dark:bg-blue-950/50">
                    <ShieldAlert className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-xs sm:text-sm text-zinc-900 dark:text-zinc-100">
                      থানা ও পুলিশ ফাঁড়ি
                    </h4>
                    <p className="text-[11px] text-zinc-500">ডিউটি অফিসার ও ওসি নম্বর</p>
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 text-zinc-400 group-hover:text-blue-600 transition-colors" />
              </Link>

              <Link
                href="/search?category=fire-service"
                className="rounded-2xl border border-zinc-200/90 bg-white p-4 hover:border-rose-300 dark:border-zinc-800 dark:bg-zinc-850 transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center dark:bg-amber-950/50">
                    <Flame className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-xs sm:text-sm text-zinc-900 dark:text-zinc-100">
                      ফায়ার সার্ভিস স্টেশন
                    </h4>
                    <p className="text-[11px] text-zinc-500">রেসকিউ টিম ও কন্ট্রোল রুম</p>
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 text-zinc-400 group-hover:text-amber-600 transition-colors" />
              </Link>
            </div>
          </div>
        )}

        {/* TAB 4: LIVE NOTICES (CITIZEN BULLETIN) */}
        {activeTab === "notices" && (
          <div className="pt-6 space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-xs text-zinc-500">
                {lang === "bn"
                  ? "সাধারণ নাগরিকদের সরাসরি মাঠ পর্যায়ের আপডেট ও নোটিশ (লগইন ছাড়াই পোস্ট করুন):"
                  : "Ground updates & alerts submitted directly by local citizens:"}
              </p>
              <button
                onClick={() => setShowNoticeModal(true)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-1.5 text-xs font-bold text-white shadow-xs hover:bg-blue-700 transition-all"
              >
                <MessageSquarePlus className="h-3.5 w-3.5" />
                <span>{lang === "bn" ? "নোটিশ পোস্ট করুন" : "Post Notice"}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {notices.map((n) => (
                <div
                  key={n.id}
                  className="rounded-2xl border border-zinc-200/90 bg-zinc-50/60 p-4 flex flex-col justify-between hover:border-blue-300 dark:border-zinc-800 dark:bg-zinc-850 transition-all"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md dark:bg-blue-950 dark:text-blue-300">
                        📍 {n.banglaArea || n.area}
                      </span>
                      <span className="text-[10px] text-zinc-400">{n.timeAgo}</span>
                    </div>
                    <p className="text-xs text-zinc-800 dark:text-zinc-200 font-medium leading-relaxed pt-1">
                      {n.message}
                    </p>
                  </div>

                  <div className="mt-4 pt-2.5 border-t border-zinc-200/60 dark:border-zinc-750 flex items-center justify-between text-[11px] text-zinc-500">
                    <span>পোস্টকারী: {n.author}</span>
                    <button
                      onClick={() => handleNoticeUpvote(n.id)}
                      className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-700 font-bold dark:text-blue-400"
                    >
                      <ThumbsUp className="h-3 w-3" />
                      <span>{n.upvotes} সহায়ক</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {noticeToast && (
              <div className="rounded-xl bg-blue-600 p-2 text-center text-xs font-bold text-white">
                ✓ আপনার নোটিশ লাইভ পোস্ট হয়েছে! ধন্যবাদ।
              </div>
            )}
          </div>
        )}

        {/* TAB 5: AIRPORT FLIGHT INFORMATION (হযরত শাহজালাল আন্তর্জাতিক বিমানবন্দর - DAC) */}
        {activeTab === "flights" && (
          <div className="pt-6 space-y-5">
            {/* Airport Header Info & Controls */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-sky-50 dark:bg-sky-950/30 border border-sky-200/80 dark:border-sky-800/60 p-4 rounded-2xl">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-sky-500 animate-ping" />
                  <span className="text-xs font-black uppercase tracking-wider text-sky-800 dark:text-sky-300">
                    {airportMetaMap[flightAirport].nameBn}
                  </span>
                  <span className="text-[10px] bg-sky-200/80 dark:bg-sky-900 text-sky-800 dark:text-sky-200 font-bold px-2 py-0.5 rounded-full">
                    ২৪/৭ লাইভ
                  </span>
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-300">
                  {lang === "bn"
                    ? "সকল ফ্লাইটের সময়সূচি, বোর্ডিং, টিকিট ভাড়া ও আগমন-বহির্গমন স্ট্যাটাস।"
                    : "Real-time departure, arrival, gate, belt, and ticket fare statuses."}
                </p>

                {/* 3-Airport Selector Pills */}
                <div className="flex items-center gap-1.5 pt-1">
                  <button
                    onClick={() => setFlightAirport("DAC")}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                      flightAirport === "DAC"
                        ? "bg-sky-600 text-white shadow-2xs"
                        : "bg-white/80 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700"
                    }`}
                  >
                    🛫 ঢাকা (DAC)
                  </button>
                  <button
                    onClick={() => setFlightAirport("CGP")}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                      flightAirport === "CGP"
                        ? "bg-sky-600 text-white shadow-2xs"
                        : "bg-white/80 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700"
                    }`}
                  >
                    🛫 চট্টগ্রাম (CGP)
                  </button>
                  <button
                    onClick={() => setFlightAirport("ZYL")}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                      flightAirport === "ZYL"
                        ? "bg-sky-600 text-white shadow-2xs"
                        : "bg-white/80 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700"
                    }`}
                  >
                    🛫 সিলেট (ZYL)
                  </button>
                </div>
              </div>

              {/* Direction Toggle: Departure vs Arrival */}
              <div className="flex items-center gap-1.5 bg-white dark:bg-zinc-900 p-1 rounded-xl border border-sky-200 dark:border-sky-800/80 self-start md:self-auto">
                <button
                  onClick={() => setFlightDirection("departure")}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    flightDirection === "departure"
                      ? "bg-sky-600 text-white shadow-xs"
                      : "text-zinc-600 dark:text-zinc-300 hover:text-zinc-900"
                  }`}
                >
                  <PlaneTakeoff className="h-3.5 w-3.5" />
                  <span>{lang === "bn" ? "🛫 বহির্গমন (Departures)" : "Departures"}</span>
                </button>
                <button
                  onClick={() => setFlightDirection("arrival")}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    flightDirection === "arrival"
                      ? "bg-sky-600 text-white shadow-xs"
                      : "text-zinc-600 dark:text-zinc-300 hover:text-zinc-900"
                  }`}
                >
                  <PlaneLanding className="h-3.5 w-3.5" />
                  <span>{lang === "bn" ? "🛬 আগমনি (Arrivals)" : "Arrivals"}</span>
                </button>
              </div>
            </div>

            {/* Filter Bar: Sector & Search */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
              {/* Sector Filter */}
              <div className="flex items-center gap-1.5 bg-zinc-100 dark:bg-zinc-800 p-1 rounded-xl text-xs font-bold w-full sm:w-auto">
                <button
                  onClick={() => setFlightSector("all")}
                  className={`px-3 py-1 rounded-lg transition-colors ${
                    flightSector === "all"
                      ? "bg-white text-zinc-900 shadow-xs dark:bg-zinc-700 dark:text-white"
                      : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900"
                  }`}
                >
                  {lang === "bn" ? "সকল ফ্লাইট" : "All Flights"}
                </button>
                <button
                  onClick={() => setFlightSector("international")}
                  className={`px-3 py-1 rounded-lg transition-colors ${
                    flightSector === "international"
                      ? "bg-white text-zinc-900 shadow-xs dark:bg-zinc-700 dark:text-white"
                      : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900"
                  }`}
                >
                  {lang === "bn" ? "🌐 আন্তর্জাতিক" : "International"}
                </button>
                <button
                  onClick={() => setFlightSector("domestic")}
                  className={`px-3 py-1 rounded-lg transition-colors ${
                    flightSector === "domestic"
                      ? "bg-white text-zinc-900 shadow-xs dark:bg-zinc-700 dark:text-white"
                      : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900"
                  }`}
                >
                  {lang === "bn" ? "🇧🇩 অভ্যন্তরীণ" : "Domestic"}
                </button>
              </div>

              {/* Search Box */}
              <div className="relative w-full sm:w-72">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-400" />
                <input
                  type="text"
                  value={flightSearch}
                  onChange={(e) => setFlightSearch(e.target.value)}
                  placeholder={lang === "bn" ? "ফ্লাইট নম্বর বা শহর খুঁজুন..." : "Search flight no or city..."}
                  className="w-full rounded-xl border border-zinc-200 pl-9 pr-3 py-1.5 text-xs bg-zinc-50 dark:bg-zinc-800 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-hidden focus:ring-1 focus:ring-sky-500"
                />
              </div>
            </div>

            {/* Flight Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {filteredFlights.length > 0 ? (
                filteredFlights.map((flight) => {
                  const badge = getFlightStatusBadge(flight.status);
                  return (
                    <div
                      key={flight.id}
                      className="rounded-2xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-800/80 p-4 shadow-xs hover:border-sky-300 dark:hover:border-sky-700 transition-all space-y-3"
                    >
                      {/* Top Row: Airline & Status Badge */}
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-xs font-black text-sky-700 dark:text-sky-300">
                            {flight.flightNumber}
                          </p>
                          <p className="text-[11px] font-semibold text-zinc-600 dark:text-zinc-300 truncate max-w-[170px]">
                            {lang === "bn" ? flight.airlineBn : flight.airline}
                          </p>
                        </div>
                        <span
                          className={`text-[10px] font-black border px-2 py-0.5 rounded-full ${badge.color}`}
                        >
                          {lang === "bn" ? badge.labelBn : badge.labelEn}
                        </span>
                      </div>

                      {/* Middle: Route & Times */}
                      <div className="bg-zinc-50 dark:bg-zinc-900/60 p-2.5 rounded-xl border border-zinc-100 dark:border-zinc-800/50 flex items-center justify-between">
                        <div>
                          <p className="text-[10px] text-zinc-400 uppercase font-bold">
                            {lang === "bn" ? "উৎস" : "Origin"}
                          </p>
                          <p className="text-xs font-black text-zinc-800 dark:text-zinc-100">
                            {lang === "bn" ? flight.originCityBn : flight.originCity} ({flight.originCode})
                          </p>
                        </div>
                        <div className="flex flex-col items-center px-2">
                          <Plane className="h-3.5 w-3.5 text-sky-500 rotate-90" />
                          <span className="text-[9px] text-zinc-400 font-mono">DIRECT</span>
                        </div>
                        <div className="text-right">
                          <p className="text-[10px] text-zinc-400 uppercase font-bold">
                            {lang === "bn" ? "গন্তব্য" : "Destination"}
                          </p>
                          <p className="text-xs font-black text-zinc-800 dark:text-zinc-100">
                            {lang === "bn" ? flight.destinationCityBn : flight.destinationCity} ({flight.destinationCode})
                          </p>
                        </div>
                      </div>

                      {/* Ticket Price Row */}
                      <div className="flex items-center justify-between bg-amber-50/70 dark:bg-amber-950/20 px-3 py-1.5 rounded-xl border border-amber-200/60 dark:border-amber-900/40">
                        <div className="flex items-center gap-1.5">
                          <Ticket className="h-3.5 w-3.5 text-amber-600" />
                          <span className="text-[11px] font-bold text-zinc-600 dark:text-zinc-300">টিকিট ভাড়া:</span>
                          <span className="text-xs font-black text-amber-800 dark:text-amber-300">{flight.ticketPriceFormatted}</span>
                        </div>
                        <a
                          href={flight.bookingUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded-md bg-amber-500 hover:bg-amber-600 text-white px-2 py-0.5 text-[10px] font-bold shadow-2xs transition-colors"
                        >
                          <span>বুকিং</span>
                          <ExternalLink className="h-2.5 w-2.5" />
                        </a>
                      </div>

                      {/* Bottom Info: Times, Terminal & Gate/Belt */}
                      <div className="flex items-center justify-between text-[11px] text-zinc-500 pt-0.5 border-t border-zinc-100 dark:border-zinc-800">
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3 text-zinc-400" />
                          <span className="font-bold text-zinc-700 dark:text-zinc-300">
                            {flight.scheduledTime}
                          </span>
                          {flight.estimatedTime !== flight.scheduledTime && (
                            <span className="text-rose-500 font-bold text-[10px]">
                              ({flight.estimatedTime})
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-zinc-700 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-700/60 px-1.5 py-0.5 rounded-sm">
                            {lang === "bn" ? flight.terminalBn : flight.terminal}
                          </span>
                          {flight.gate && (
                            <span className="font-bold text-sky-600 dark:text-sky-400">
                              Gate {flight.gate}
                            </span>
                          )}
                          {flight.belt && (
                            <span className="font-bold text-emerald-600 dark:text-emerald-400">
                              Belt {flight.belt}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="col-span-full py-8 text-center text-xs text-zinc-500 bg-zinc-50 dark:bg-zinc-800/40 rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800">
                  {lang === "bn" ? "কোনো ফ্লাইট পাওয়া যায়নি।" : "No matching flights found."}
                </div>
              )}
            </div>

            {/* Airport Transit Guide & Helpline Footer */}
            <div className="rounded-2xl bg-zinc-900 text-white p-4 sm:p-5 shadow-sm space-y-3">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                <span className="text-xs font-black text-sky-400 flex items-center gap-1.5">
                  <Navigation className="h-3.5 w-3.5" />
                  <span>{lang === "bn" ? "এয়ারপোর্টে যাতায়াত নির্দেশিকা ও হেল্পলাইন" : "Airport Transit Guide & Helpline"}</span>
                </span>
                <span className="text-[10px] text-zinc-400">
                  {lang === "bn" ? "কুর্মিটোলা, ঢাকা" : "Kurmitola, Dhaka"}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-zinc-300">
                <div className="space-y-1.5">
                  <p>
                    <strong className="text-white">🚇 মেট্রোরেল:</strong> {airportTransitGuide.metroRail}
                  </p>
                  <p>
                    <strong className="text-white">🚗 এক্সপ্রেসওয়ে:</strong> {airportTransitGuide.expressway}
                  </p>
                  <p>
                    <strong className="text-white">🚆 ট্রেন স্টেশন:</strong> {airportTransitGuide.railway}
                  </p>
                </div>
                <div className="space-y-1.5">
                  <p>
                    <strong className="text-white">🚌 বাস ও ভাড়া:</strong> {airportTransitGuide.busRoutes}
                  </p>
                  <p>
                    <strong className="text-white">🚖 সিএনজি ও ট্যাক্সি:</strong> {airportTransitGuide.cngTaxiFare}
                  </p>
                  <p className="text-sky-300 font-bold">
                    📞 {airportTransitGuide.emergencyHelpline}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: LIVE SPORTS (CRICKET & FOOTBALL) */}
        {activeTab === "sports" && (
          <div className="pt-6 space-y-5 animate-fade-in">
            {/* Header with Sub-tabs */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-rose-50 dark:bg-rose-950/30 border border-rose-200/80 dark:border-rose-900/60 p-4 rounded-2xl">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500 animate-ping" />
                  <span className="text-xs font-black uppercase tracking-wider text-rose-800 dark:text-rose-300">
                    {lang === "bn" ? "খেলাধুলা লাইভ সেন্টার (ক্রিকেট ও ফুটবল)" : "Live Sports Center"}
                  </span>
                  <span className="text-[10px] bg-rose-200 dark:bg-rose-900 text-rose-800 dark:text-rose-200 font-bold px-2 py-0.5 rounded-full">
                    লাইভ আপডেট
                  </span>
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-300">
                  {lang === "bn"
                    ? "বাংলাদেশ জাতীয় দল, বিপিএল ও আন্তর্জাতিক শীর্ষ টুর্নামেন্টের স্কোরবোর্ড।"
                    : "Real-time match status, runs, overs, wickets & football scores."}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSportsSubTab("cricket")}
                  className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-all ${
                    sportsSubTab === "cricket"
                      ? "bg-rose-600 text-white shadow-xs"
                      : "bg-white text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                  }`}
                >
                  🏏 ক্রিকেট
                </button>
                <button
                  onClick={() => setSportsSubTab("football")}
                  className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-all ${
                    sportsSubTab === "football"
                      ? "bg-rose-600 text-white shadow-xs"
                      : "bg-white text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                  }`}
                >
                  ⚽ ফুটবল
                </button>
                <Link
                  href="/sports"
                  className="rounded-xl border border-rose-300 bg-white px-3 py-1.5 text-xs font-bold text-rose-700 hover:bg-rose-50 dark:bg-zinc-800 dark:text-rose-300 dark:border-rose-800 transition-colors"
                >
                  পূর্ণাঙ্গ স্কোরবোর্ড →
                </Link>
              </div>
            </div>

            {/* Cricket Tab */}
            {sportsSubTab === "cricket" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {sampleCricketMatches.slice(0, 2).map((m) => (
                  <div
                    key={m.id}
                    className="rounded-2xl border border-rose-200/80 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-850 space-y-3"
                  >
                    <div className="flex items-center justify-between border-b border-zinc-100 pb-2 dark:border-zinc-800 text-xs">
                      <span className="font-bold text-zinc-600 dark:text-zinc-400">
                        {m.tournamentBn} • {m.matchType}
                      </span>
                      {m.status === "LIVE" ? (
                        <span className="rounded-full bg-rose-600 text-white text-[10px] font-black px-2 py-0.5 animate-pulse">
                          🔴 লাইভ
                        </span>
                      ) : (
                        <span className="text-[10px] bg-zinc-100 px-2 py-0.5 rounded-full font-bold">
                          {m.startTime}
                        </span>
                      )}
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                          <span className="text-xl">{m.team1.flag}</span>
                          <span>{m.team1.nameBn}</span>
                        </span>
                        <span className="font-mono font-black text-sm">
                          {m.team1.score || "—"} {m.team1.overs && `(${m.team1.overs} ওভ)`}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                          <span className="text-xl">{m.team2.flag}</span>
                          <span>{m.team2.nameBn}</span>
                        </span>
                        <span className="font-mono font-black text-sm">
                          {m.team2.score || "—"} {m.team2.overs && `(${m.team2.overs} ওভ)`}
                        </span>
                      </div>
                    </div>

                    {m.liveDetails?.equationBn && (
                      <div className="rounded-xl bg-rose-50 p-2 text-xs font-bold text-rose-800 dark:bg-rose-950/40 dark:text-rose-300">
                        ⚡ {m.liveDetails.equationBn}
                      </div>
                    )}

                    <div className="text-[10px] text-zinc-500 pt-1 flex justify-between">
                      <span>{m.venueBn}</span>
                      <span>{m.statusNoteBn}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Football Tab */}
            {sportsSubTab === "football" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {sampleFootballMatches.slice(0, 2).map((m) => (
                  <div
                    key={m.id}
                    className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-850 space-y-3"
                  >
                    <div className="flex items-center justify-between border-b border-zinc-100 pb-2 dark:border-zinc-800 text-xs">
                      <span className="font-bold text-zinc-600 dark:text-zinc-400">
                        {m.tournamentBn}
                      </span>
                      {m.status === "LIVE" ? (
                        <span className="rounded-full bg-rose-600 text-white text-[10px] font-black px-2 py-0.5 animate-pulse">
                          🔴 {m.minute || "লাইভ"}
                        </span>
                      ) : (
                        <span className="text-[10px] bg-zinc-100 px-2 py-0.5 rounded-full font-bold">
                          {m.startTime}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center justify-between py-1">
                      <div className="flex items-center gap-2 font-bold text-zinc-900 dark:text-zinc-100">
                        <span className="text-xl">{m.team1.flag}</span>
                        <span>{m.team1.nameBn}</span>
                      </div>
                      <div className="font-mono font-black text-lg">
                        {m.team1.goals !== undefined ? `${m.team1.goals} - ${m.team2.goals}` : "VS"}
                      </div>
                      <div className="flex items-center gap-2 font-bold text-zinc-900 dark:text-zinc-100">
                        <span>{m.team2.nameBn}</span>
                        <span className="text-xl">{m.team2.flag}</span>
                      </div>
                    </div>

                    <div className="text-[10px] text-zinc-500 pt-1 flex justify-between">
                      <span>{m.venueBn}</span>
                      <span>{m.statusNoteBn}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Notice Submission Modal */}
      {showNoticeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-fade-in">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-black text-zinc-900 dark:text-zinc-100">
                {lang === "bn" ? "এলাকার লাইভ আপডেট পোস্ট করুন" : "Post Local Live Update"}
              </h3>
              <button
                onClick={() => setShowNoticeModal(false)}
                className="rounded-full p-1 text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handlePostNotice} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-zinc-700 dark:text-zinc-300 block mb-1">
                  এলাকা বা স্থান (উদা: ধানমন্ডি ২৭, মিরপুর ১০)
                </label>
                <input
                  type="text"
                  required
                  value={areaInput}
                  onChange={(e) => setAreaInput(e.target.value)}
                  placeholder="যেমন: কারওয়ান বাজার মোড়"
                  className="w-full rounded-xl border border-zinc-200 p-2.5 bg-zinc-50 dark:bg-zinc-800 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100"
                />
              </div>

              <div>
                <label className="font-bold text-zinc-700 dark:text-zinc-300 block mb-1">
                  আপনার বার্তা বা নোটিশ
                </label>
                <textarea
                  required
                  rows={3}
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  placeholder="যেমন: বিদ্যুৎ এসেছে, দোকানপাট ও লিফট খোলা আছে..."
                  className="w-full rounded-xl border border-zinc-200 p-2.5 bg-zinc-50 dark:bg-zinc-800 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100"
                />
              </div>

              <div>
                <label className="font-bold text-zinc-700 dark:text-zinc-300 block mb-1">
                  আপনার নাম (ঐচ্ছিক)
                </label>
                <input
                  type="text"
                  value={authorInput}
                  onChange={(e) => setAuthorInput(e.target.value)}
                  placeholder="উদা: সাজিদ"
                  className="w-full rounded-xl border border-zinc-200 p-2.5 bg-zinc-50 dark:bg-zinc-800 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowNoticeModal(false)}
                  className="rounded-xl border px-4 py-2 font-bold text-zinc-600 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  disabled={submittingNotice || !messageInput.trim()}
                  className="rounded-xl bg-blue-600 px-5 py-2 font-bold text-white hover:bg-blue-700 disabled:opacity-50"
                >
                  {submittingNotice ? "পোস্ট হচ্ছে..." : "পোস্ট করুন"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
