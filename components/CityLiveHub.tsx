// components/CityLiveHub.tsx - Real-time City Pulse, Live Sports, 24/7 Essentials & Emergency Lifeline
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useLanguage } from "./LanguageContext";
import {
  CricketMatch,
  FootballMatch,
  sampleCricketMatches,
  sampleFootballMatches,
} from "@/lib/sportsData";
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
  Phone,
  ArrowRight,
  ShieldAlert,
  Flame,
  Hospital,
  ChevronRight,
  AlertTriangle,
  Search,
  ExternalLink,
  Shield,
  LifeBuoy,
  HeartPulse,
  Radio,
  Sparkles,
  Zap,
  Droplet,
  FlameKindling,
  RefreshCw,
  Trophy,
  Play,
  Pause,
} from "lucide-react";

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

interface EmergencyItem {
  number: string;
  titleBn: string;
  titleEn: string;
  badgeBn: string;
  category: "police" | "medical" | "govt" | "rights" | "disaster";
  descBn: string;
  hours: string;
}

export function CityLiveHub() {
  const { lang } = useLanguage();
  const [activeTab, setActiveTab] = useState<
    "sports" | "night" | "traffic" | "emergency" | "utilities" | "notices"
  >("sports");

  // =========================================================================
  // 1. LIVE SPORTS REAL-TIME ENGINE (AUTHENTIC CRICINFO & ESPN API INTEGRATION)
  // =========================================================================
  const [sportsCategory, setSportsCategory] = useState<"cricket" | "football">("cricket");
  const [liveCricketList, setLiveCricketList] = useState<CricketMatch[]>(sampleCricketMatches);
  const [liveFootballList, setLiveFootballList] = useState<FootballMatch[]>(sampleFootballMatches);
  const [selectedCricketIdx, setSelectedCricketIdx] = useState<number>(0);
  const [selectedFootballIdx, setSelectedFootballIdx] = useState<number>(0);
  const [isSportsLoading, setIsSportsLoading] = useState<boolean>(false);
  const [lastSportsSync, setLastSportsSync] = useState<string>("");
  const [isSportsAutoRefresh, setIsSportsAutoRefresh] = useState<boolean>(true);

  const fetchLiveScores = async (force = false) => {
    setIsSportsLoading(true);
    try {
      const res = await fetch(`/api/sports${force ? "?refresh=true" : ""}`, { cache: "no-store" });
      const json = await res.json();
      if (json.success && json.data) {
        const cric =
          json.data.liveCricket?.length > 0
            ? json.data.liveCricket
            : json.data.recentCricket?.length > 0
            ? json.data.recentCricket
            : sampleCricketMatches;
        const fb =
          json.data.liveFootball?.length > 0
            ? json.data.liveFootball
            : json.data.recentFootball?.length > 0
            ? json.data.recentFootball
            : sampleFootballMatches;

        setLiveCricketList(cric);
        setLiveFootballList(fb);
        const now = new Date();
        setLastSportsSync(
          now.toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: true,
          })
        );
      }
    } catch (e) {
      console.warn("Failed to fetch live sports:", e);
    } finally {
      setIsSportsLoading(false);
    }
  };

  useEffect(() => {
    fetchLiveScores();
    if (!isSportsAutoRefresh) return;
    const interval = setInterval(() => {
      fetchLiveScores();
    }, 25000); // 25 seconds auto-refresh
    return () => clearInterval(interval);
  }, [isSportsAutoRefresh]);

  const activeCricket = liveCricketList[selectedCricketIdx] || liveCricketList[0] || sampleCricketMatches[0];
  const activeFootball = liveFootballList[selectedFootballIdx] || liveFootballList[0] || sampleFootballMatches[0];

  // =========================================================================
  // 2. NIGHT OWL 24/7 ESSENTIALS
  // =========================================================================
  const [nightFilter, setNightFilter] = useState<string>("all");

  const NIGHT_ITEMS = [
    {
      name: "লাজ ফার্মা কলাবাগান (মডেল ফার্মেসি)",
      nameEn: "Lazz Pharma Kalabagan",
      category: "pharmacy",
      type: "💊 ২৪/৭ ফার্মেসি",
      area: "কলাবাগান, মিরপুর রোড",
      slug: "lazz-pharma-kalabagan",
      desc: "সার্বক্ষণিক মডেল ফার্মেসি, জরুরি প্রেসক্রিপশন ও বেবি কেয়ার সামগ্রী পাওয়া যায়।",
      phone: "+880 1711-234567",
    },
    {
      name: "তামান্না ফার্মেসি মিরপুর ১০",
      nameEn: "Tamanna Pharmacy Mirpur 10",
      category: "pharmacy",
      type: "💊 ২৪/৭ ফার্মেসি",
      area: "মিরপুর ১০ গোলচত্বর",
      slug: "tamanna-pharmacy-mirpur-10",
      desc: "মিরপুর ১০ মোড়ে ২৪ ঘণ্টা খোলা শতভাগ নির্ভরযোগ্য ওষুধের দোকান।",
      phone: "+880 1711-445566",
    },
    {
      name: "আল-রাজি ফার্মেসি ফার্মগেট",
      nameEn: "Al-Razi Pharmacy Farmgate",
      category: "pharmacy",
      type: "💊 ২৪/৭ ফার্মেসি",
      area: "ফার্মগেট পুলিশ বক্স সংলগ্ন",
      slug: "al-razi-pharmacy-farmgate",
      desc: "মধ্যরাতে জরুরি ইনজেকশন, স্যালাইন ও লাইফ সেভিং মেডিসিন সেবা।",
      phone: "01712-334455",
    },
    {
      name: "ঢাকা মেডিকেল কলেজ হাসপাতাল (DMCH)",
      nameEn: "Dhaka Medical College Hospital",
      category: "hospital",
      type: "🏥 জরুরি ট্রমা কেয়ার",
      area: "বকশীবাজার, পুরান ঢাকা",
      slug: "dhaka-medical-college-hospital-dmch",
      desc: "জরুরি বিভাগ, ওটি ও ব্লাড ব্যাংক সার্বক্ষণিক চিকিৎসকদের অধীনে সচল।",
      phone: "02-55165088",
    },
    {
      name: "স্কয়ার হাসপাতাল ইমার্জেন্সি",
      nameEn: "Square Hospital Emergency",
      category: "hospital",
      type: "🏥 আইসিইউ ও ট্রমা",
      area: "পান্থপথ, ঢাকা",
      slug: "square-hospital-dhaka",
      desc: "২৪ ঘণ্টা লাইফ সাপোর্ট অ্যাম্বুলেন্স, কার্ডিয়াক ও ক্রিটিক্যাল কেয়ার ইউনিট।",
      phone: "10616",
    },
    {
      name: "হাজী বিরিয়ানি নাজিরা বাজার",
      nameEn: "Haji Biryani Nazira Bazar",
      category: "food",
      type: "🍲 গভীর রাতের খাবার",
      area: "নাজিরা বাজার, পুরান ঢাকা",
      slug: "haji-biryani-nazira-bazar",
      desc: "রাত ১:০০ থেকে ২:০০ টা পর্যন্ত খাঁটি সরিষার তেলের খাসির বিরিয়ানি।",
      phone: "01711-000000",
    },
    {
      name: "স্টার হোটেল অ্যান্ড কাবাব",
      nameEn: "Star Hotel & Kabab",
      category: "food",
      type: "🍲 গভীর রাতের খাবার",
      area: "ঠাটারী বাজার / ধানমন্ডি ২",
      slug: "star-hotel-and-kabab",
      desc: "রাত ১২:৩০ পর্যন্ত গরম নান, চাপ, কাবাব ও ফলুদা পাওয়া যায়।",
      phone: "02-9562771",
    },
    {
      name: "ট্রাস্ট ফিলিং স্টেশন ও সিএনজি",
      nameEn: "Trust Filling Station",
      category: "fuel",
      type: "⛽ ২৪/৭ পেট্রোল পাম্প",
      area: "বিমানবন্দর সড়ক, কুর্মিটোলা",
      slug: "trust-filling-station-airport",
      desc: "সারারাত অকটেন, পেট্রোল, ডিজেল ও টায়ার প্রেশার চেক পয়েন্ট সচল।",
      phone: "01713-112233",
    },
  ];

  const filteredNightItems =
    nightFilter === "all"
      ? NIGHT_ITEMS
      : NIGHT_ITEMS.filter((item) => item.category === nightFilter);

  // =========================================================================
  // 3. LIVE ROAD TRAFFIC
  // =========================================================================
  const [routes, setRoutes] = useState<RouteTraffic[]>([
    {
      id: "rt-mirpur",
      roadNameBn: "🚗 মিরপুর রোড (মিরপুর ১০ ⇋ সায়েন্সল্যাব)",
      roadNameEn: "Mirpur Road",
      status: "moderate",
      statusTextBn: "🟡 মাঝারি ট্রাফিক (ধীরগতি)",
      statusTextEn: "Moderate Slow Traffic",
      updatedMinsAgo: 5,
      tipBn: "আসাদগেট ও কলাবাগানে সিগন্যালে ৫-১০ মিনিট অপেক্ষা করতে হতে পারে।",
      tipEn: "Expect 5-10m delay at Asadgate.",
    },
    {
      id: "rt-kazi-nazrul",
      roadNameBn: "🚙 কাজী নজরুল ইসলাম এভিনিউ (বাংলামোটর ⇋ শাহবাগ)",
      roadNameEn: "Kazi Nazrul Islam Ave",
      status: "clear",
      statusTextBn: "🟢 স্বাভাবিক গতি",
      statusTextEn: "Normal Flow",
      updatedMinsAgo: 3,
      tipBn: "শাহবাগ মোড় পার হতে সময় লাগছে গড়ে ২ মিনিট।",
      tipEn: "Smooth movement near Shahbagh.",
    },
    {
      id: "rt-progoti",
      roadNameBn: "🚗 প্রগতি সরণি (কুড়িল বিশ্বরোড ⇋ রামপুরা)",
      roadNameEn: "Progoti Shoroni",
      status: "heavy",
      statusTextBn: "🔴 ভারী যানজট",
      statusTextEn: "Heavy Congestion",
      updatedMinsAgo: 7,
      tipBn: "নতুনবাজার ও বাড্ডা মোড়ে দীর্ঘ সিগন্যাল, সম্ভব হলে হাতিরঝিল ব্যবহার করুন।",
      tipEn: "Avoid Badda junction if possible.",
    },
    {
      id: "rt-mohakhali",
      roadNameBn: "🚙 মহাখালী ⇋ গুলশান ১ লিংক রোড",
      roadNameEn: "Mohakhali-Gulshan Link Road",
      status: "moderate",
      statusTextBn: "🟡 ধীরগতি চলাচল",
      statusTextEn: "Slow Moving",
      updatedMinsAgo: 4,
      tipBn: "মহাখালী আমতলী সিগন্যালে কিছুটা চাপ রয়েছে।",
      tipEn: "Moderate queue at Amtoli junction.",
    },
    {
      id: "rt-hatirjheel",
      roadNameBn: "🌊 হাতিরঝিল চক্রাকার বাস ও ওয়াটার ট্যাক্সি",
      roadNameEn: "Hatirjheel Water Taxi & Circular Bus",
      status: "clear",
      statusTextBn: "🟢 নিয়মিত সার্ভিস চালু",
      statusTextEn: "Fast & Regular Boats",
      updatedMinsAgo: 2,
      tipBn: "এফডিসি থেকে রামপুরা/বাড্ডা যেতে ওয়াটার ট্যাক্সি প্রতি ৮ মিনিটে ছাড়ছে।",
      tipEn: "Boats running every 8 minutes.",
    },
  ]);
  const [selectedRoad, setSelectedRoad] = useState("");
  const [userStatus, setUserStatus] = useState<"clear" | "moderate" | "heavy">("moderate");
  const [trafficToast, setTrafficToast] = useState(false);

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

  // =========================================================================
  // 4. EMERGENCY 999 HELPLINES
  // =========================================================================
  const EMERGENCY_HELPLINES: EmergencyItem[] = [
    {
      number: "999",
      titleBn: "জাতীয় জরুরি সেবা (পুলিশ, অ্যাম্বুলেন্স ও ফায়ার সার্ভিস)",
      titleEn: "National Emergency Service (999)",
      badgeBn: "সর্বোচ্চ অগ্রাধিকার",
      category: "police",
      descBn: "যেকোনো তাৎক্ষণিক পুলিশ সহায়তা, অগ্নিকাণ্ড ও জরুরি সরকারি অ্যাম্বুলেন্স পেতে ২৪ ঘণ্টা টোল-ফ্রি।",
      hours: "২৪ ঘণ্টা / ৭ দিন (টোল-ফ্রি)",
    },
    {
      number: "16263",
      titleBn: "স্বাস্থ্য বাতায়ন (সরকারি ফ্রি ডাক্তার পরামর্শ ও অ্যাম্বুলেন্স)",
      titleEn: "National Health Helpline (16263)",
      badgeBn: "স্বাস্থ্য অধিদপ্তর",
      category: "medical",
      descBn: "অভিজ্ঞ চিকিৎসকদের কাছ থেকে সার্বক্ষণিক ফ্রি প্রাথমিক চিকিৎসা ও প্রেসক্রিপশন গাইডলাইন।",
      hours: "২৪ ঘণ্টা / ৭ দিন (টোল-ফ্রি)",
    },
    {
      number: "333",
      titleBn: "সরকারি তথ্য ও নাগরিক সেবা হটলাইন",
      titleEn: "Government Services Hotline (333)",
      badgeBn: "এটুআই ও মন্ত্রিপরিষদ",
      category: "govt",
      descBn: "সরকারি সেবা পাওয়ার নিয়ম, জরুরি সামাজিক সমস্যা প্রতিকার ও তথ্য জানতে ডিজিটাল হটলাইন।",
      hours: "২৪ ঘণ্টা / ৭ দিন (টোল-ফ্রি)",
    },
    {
      number: "109",
      titleBn: "নারী ও শিশু নির্যাতন প্রতিরোধ সেল",
      titleEn: "Women & Child Helpline (109)",
      badgeBn: "মহিলা ও শিশু মন্ত্রণালয়",
      category: "rights",
      descBn: "নারী ও শিশুদের প্রতি সহিংসতা, বাল্যবিয়ে ও হয়রানি প্রতিরোধে তাৎক্ষণিক সহায়তা ও আইনি সেল।",
      hours: "২৪ ঘণ্টা / ৭ দিন (টোল-ফ্রি)",
    },
    {
      number: "1090",
      titleBn: "বন্যা ও দুর্যোগের আগাম সতর্কবার্তা",
      titleEn: "Disaster Early Warning (1090)",
      badgeBn: "দুর্যোগ ব্যবস্থাপনা",
      category: "disaster",
      descBn: "ঘূর্ণিঝড়, নদীভাঙন ও আবহাওয়ার জরুরি সতর্কবার্তা জানতে সরকারি ভয়েস ইনফরমেশন সিস্টেম।",
      hours: "২৪ ঘণ্টা / ৭ দিন (টোল-ফ্রি)",
    },
    {
      number: "16122",
      titleBn: "ভূমি সেবা ও খতিয়ান হেল্পলাইন",
      titleEn: "Land Services Hotline (16122)",
      badgeBn: "ভূমি মন্ত্রণালয়",
      category: "govt",
      descBn: "নামজারি, ই-পর্চা, জমির খাজনা ও নামজারি ফি সংক্রান্ত নাগরিক সহায়তা।",
      hours: "সকাল ৯:০০ - রাত ৮:০০",
    },
  ];

  // =========================================================================
  // 5. CITY UTILITY DISRUPTIONS (POWER, GAS, WATER)
  // =========================================================================
  const UTILITY_STATUS = [
    {
      agencyBn: "ডেসকো (DESCO)",
      serviceType: "বিদ্যুৎ সরবরাহ",
      icon: <Zap className="h-4 w-4 text-amber-500" />,
      statusBn: "🟢 স্বাভাবিক গ্রিড সঞ্চালন",
      color: "border-emerald-200 bg-emerald-50/50 dark:border-emerald-900/40 dark:bg-emerald-950/20",
      noticeBn: "মিরপুর, উত্তরা ও গুলশান ফিডারে কোনো জরুরি লোডশেডিং শিডিউল নেই।",
      hotline: "16120",
    },
    {
      agencyBn: "ডিপিডিসি (DPDC)",
      serviceType: "বিদ্যুৎ সরবরাহ",
      icon: <Zap className="h-4 w-4 text-amber-500" />,
      statusBn: "🟡 আংশিক মেইনটেন্যান্স",
      color: "border-amber-200 bg-amber-50/50 dark:border-amber-900/40 dark:bg-amber-950/20",
      noticeBn: "ধানমন্ডি ৮/এ সাবস্টেশনে সাময়িক রক্ষণাবেক্ষণের কাজ চলছে (দুপুর ২:০০ পর্যন্ত)।",
      hotline: "16116",
    },
    {
      agencyBn: "তিতাস গ্যাস (Titas Gas)",
      serviceType: "পাইপলাইন গ্যাস",
      icon: <FlameKindling className="h-4 w-4 text-orange-500" />,
      statusBn: "🟡 কম প্রেশার সতর্কবার্তা",
      color: "border-orange-200 bg-orange-50/50 dark:border-orange-900/40 dark:bg-orange-950/20",
      noticeBn: "মোহাম্মদপুর ও শ্যামলী এলাকায় দুপুর ১:০০ - ৪:০০ টা পর্যন্ত লাইনে কম প্রেশার থাকতে পারে।",
      hotline: "16496",
    },
    {
      agencyBn: "ঢাকা ওয়াসা (Dhaka WASA)",
      serviceType: "পানি সরবরাহ ও পানির গাড়ি",
      icon: <Droplet className="h-4 w-4 text-sky-500" />,
      statusBn: "🟢 বোতলজাত ও ওয়াটার বাউজার সচল",
      color: "border-sky-200 bg-sky-50/50 dark:border-sky-900/40 dark:bg-sky-950/20",
      noticeBn: "জরুরি পানির গাড়ির জন্য ওয়াসা হটলাইনে বুকিং করুন। শান্তিনগর পাম্পে নিরবচ্ছিন্ন পানি চালু।",
      hotline: "16162",
    },
  ];

  // =========================================================================
  // 6. CITIZEN NOTICES
  // =========================================================================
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

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
      <div className="rounded-3xl border border-zinc-200/90 bg-white p-5 sm:p-7 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 transition-all">
        {/* Header & Clean Segmented Control */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-100 pb-5 dark:border-zinc-800">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-black tracking-wider uppercase text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full dark:bg-emerald-950 dark:text-emerald-300">
                {lang === "bn" ? "লাইভ সিটি পালস ও নাগরিক লাইফলাইন" : "Live City Pulse & Essentials"}
              </span>
            </div>
            <h2 className="text-lg sm:text-2xl font-black text-zinc-900 dark:text-zinc-50 mt-1">
              {lang === "bn" ? "খেলাধুলা লাইভ, ২৪/৭ সেবা, রোড ট্রাফিক ও জরুরি ৯৯৯" : "Live Sports, 24/7 Places, City Traffic & Emergency 999"}
            </h2>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
              {lang === "bn"
                ? "রিয়েল-টাইম ক্রিকেট/ফুটবল স্কোর, মধ্যরাতে খোলা ফার্মেসি ও হাসপাতাল, সড়ক পরিস্থিতি ও বিদ্যুৎ-পানি সেবা।"
                : "Real-time ball-by-ball sports, late-night spots, road conditions & essential urban lifeline."}
            </p>
          </div>

          {/* Clean Segmented Tab Bar (6 Distinct Tabs - ZERO Duplication) */}
          <div className="flex items-center gap-1 bg-zinc-100 p-1.5 rounded-2xl dark:bg-zinc-800 overflow-x-auto scrollbar-none self-start md:self-auto shadow-inner">
            <button
              onClick={() => setActiveTab("sports")}
              className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold whitespace-nowrap transition-all ${
                activeTab === "sports"
                  ? "bg-rose-600 text-white shadow-xs"
                  : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
              }`}
            >
              <Trophy className="h-3.5 w-3.5" />
              <span>{lang === "bn" ? "🏏 খেলাধুলা লাইভ" : "Live Sports"}</span>
            </button>

            <button
              onClick={() => setActiveTab("night")}
              className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold whitespace-nowrap transition-all ${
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
              className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold whitespace-nowrap transition-all ${
                activeTab === "traffic"
                  ? "bg-white text-zinc-900 shadow-xs dark:bg-zinc-900 dark:text-white"
                  : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
              }`}
            >
              <Car className="h-3.5 w-3.5 text-amber-500" />
              <span>{lang === "bn" ? "🚦 লাইভ রোড ট্রাফিক" : "Live Traffic"}</span>
            </button>

            <button
              onClick={() => setActiveTab("emergency")}
              className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold whitespace-nowrap transition-all ${
                activeTab === "emergency"
                  ? "bg-white text-zinc-900 shadow-xs dark:bg-zinc-900 dark:text-white"
                  : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
              }`}
            >
              <Siren className="h-3.5 w-3.5 text-rose-500" />
              <span>{lang === "bn" ? "🚨 জরুরি ৯৯৯ ও রক্ত" : "Emergency 999"}</span>
            </button>

            <button
              onClick={() => setActiveTab("utilities")}
              className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold whitespace-nowrap transition-all ${
                activeTab === "utilities"
                  ? "bg-white text-zinc-900 shadow-xs dark:bg-zinc-900 dark:text-white"
                  : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
              }`}
            >
              <Zap className="h-3.5 w-3.5 text-amber-500" />
              <span>{lang === "bn" ? "⚡ বিদ্যুৎ, গ্যাস ও পানি" : "City Utilities"}</span>
            </button>

            <button
              onClick={() => setActiveTab("notices")}
              className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold whitespace-nowrap transition-all ${
                activeTab === "notices"
                  ? "bg-white text-zinc-900 shadow-xs dark:bg-zinc-900 dark:text-white"
                  : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
              }`}
            >
              <MessageSquarePlus className="h-3.5 w-3.5 text-blue-500" />
              <span>{lang === "bn" ? "📢 নাগরিক লাইভ নোটিশ" : "Live Notices"}</span>
            </button>
          </div>
        </div>

        {/* ============================================================== */}
        {/* TAB 1: LIVE SPORTS CENTER (REAL-TIME CRICKET & FOOTBALL) */}
        {/* ============================================================== */}
        {activeTab === "sports" && (
          <div className="pt-6 space-y-4 animate-fade-in">
            {/* Top Control Bar: Sports Switcher, Live Ticker status & Auto-refresh */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-gradient-to-r from-rose-50 via-orange-50 to-amber-50 p-3.5 rounded-2xl border border-rose-200/80 dark:border-rose-900/40 dark:from-rose-950/30 dark:to-zinc-900">
              <div className="flex items-center gap-2">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-600" />
                </span>
                <span className="text-xs font-black uppercase tracking-wider text-rose-800 dark:text-rose-300">
                  {lang === "bn" ? "লাইভ ম্যাচ ধারাভাষ্য ও রিয়েল-টাইম স্কোরবোর্ড" : "Live Match Commentary & Real-Time Scorecard"}
                </span>
                {lastSportsSync && (
                  <span className="text-[10px] text-zinc-500 hidden sm:inline">
                    (সর্বশেষ আপডেট: {lastSportsSync})
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSportsCategory("cricket")}
                  className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-all ${
                    sportsCategory === "cricket"
                      ? "bg-rose-600 text-white shadow-xs"
                      : "bg-white text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                  }`}
                >
                  🏏 ক্রিকেট লাইভ
                </button>
                <button
                  onClick={() => setSportsCategory("football")}
                  className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-all ${
                    sportsCategory === "football"
                      ? "bg-rose-600 text-white shadow-xs"
                      : "bg-white text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                  }`}
                >
                  ⚽ ফুটবল লাইভ
                </button>
                <button
                  onClick={() => fetchLiveScores(true)}
                  disabled={isSportsLoading}
                  title="তাত্ক্ষণিক স্কোর রিফ্রেশ"
                  className="flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-bold border border-rose-300 bg-rose-50 text-rose-700 hover:bg-rose-100 dark:bg-rose-950/40 dark:border-rose-800 dark:text-rose-300 transition-all"
                >
                  <RefreshCw className={`h-3 w-3 ${isSportsLoading ? "animate-spin text-rose-600" : ""}`} />
                  <span className="hidden sm:inline">{isSportsLoading ? "লোড..." : "রিফ্রেশ"}</span>
                </button>
                <button
                  onClick={() => setIsSportsAutoRefresh(!isSportsAutoRefresh)}
                  title={isSportsAutoRefresh ? "অটো-আপডেট পজ করুন" : "অটো-আপডেট চালু করুন"}
                  className={`flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-bold border ${
                    isSportsAutoRefresh
                      ? "border-emerald-300 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:border-emerald-800 dark:text-emerald-300"
                      : "border-zinc-300 bg-white text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300"
                  }`}
                >
                  {isSportsAutoRefresh ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                  <span>{isSportsAutoRefresh ? "লাইভ চালু" : "পজ করা"}</span>
                </button>
              </div>
            </div>

            {/* CRICKET LIVE DISPLAY */}
            {sportsCategory === "cricket" && (
              <div className="space-y-3.5">
                {/* Match Switcher Tabs if multiple matches available */}
                {liveCricketList.length > 1 && (
                  <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-1">
                    <span className="text-[10px] font-bold text-zinc-400 uppercase shrink-0">ম্যাচ নির্বাচন:</span>
                    {liveCricketList.map((m, idx) => (
                      <button
                        key={m.id || idx}
                        onClick={() => setSelectedCricketIdx(idx)}
                        className={`px-3 py-1 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${
                          selectedCricketIdx === idx
                            ? "bg-rose-600 text-white border-rose-600 shadow-2xs"
                            : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 border-zinc-200 dark:bg-zinc-800 dark:border-zinc-700 dark:text-zinc-300"
                        }`}
                      >
                        {m.team1.shortName || m.team1.nameBn} বনাম {m.team2.shortName || m.team2.nameBn} {m.status === "LIVE" ? "🔴" : ""}
                      </button>
                    ))}
                  </div>
                )}

                {/* Main Featured Live Match Card */}
                <div className="rounded-3xl border border-rose-200/90 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-850 shadow-sm space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-100 pb-3 dark:border-zinc-800">
                    <div className="flex items-center gap-2">
                      <span className={`rounded-full text-white text-[10px] font-black px-2.5 py-0.5 ${activeCricket.status === "LIVE" ? "bg-rose-600 animate-pulse" : "bg-zinc-600"}`}>
                        {activeCricket.status === "LIVE" ? `🔴 LIVE ${activeCricket.matchType}` : activeCricket.status === "RECENT" ? "সমাপ্ত ম্যাচ" : "আসন্ন ম্যাচ"}
                      </span>
                      <span className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
                        {activeCricket.tournamentBn} • {activeCricket.venueBn}
                      </span>
                    </div>
                    <span className="text-[11px] font-bold text-rose-700 dark:text-rose-300">
                      {activeCricket.statusNoteBn}
                    </span>
                  </div>

                  {/* Teams Score Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                    {/* Team 1 */}
                    <div className="flex items-center justify-between p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-100 dark:border-zinc-750">
                      <div className="flex items-center gap-3">
                        <span className="text-3xl">{activeCricket.team1.flag || "🏏"}</span>
                        <div>
                          <h4 className="font-black text-sm text-zinc-900 dark:text-zinc-100">
                            {activeCricket.team1.nameBn}
                          </h4>
                          {activeCricket.team1.overs && (
                            <span className="text-[11px] text-zinc-500">{activeCricket.team1.overs} ওভার</span>
                          )}
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-black text-zinc-900 dark:text-zinc-100 font-mono">
                          {activeCricket.team1.score || "—"}
                        </p>
                      </div>
                    </div>

                    {/* Team 2 */}
                    <div className="flex items-center justify-between p-3.5 rounded-2xl bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200/80 dark:border-rose-900/60">
                      <div className="flex items-center gap-3">
                        <span className="text-3xl">{activeCricket.team2.flag || "🏏"}</span>
                        <div>
                          <div className="flex items-center gap-1.5">
                            <h4 className="font-black text-sm text-zinc-900 dark:text-zinc-100">
                              {activeCricket.team2.nameBn}
                            </h4>
                            {activeCricket.status === "LIVE" && (
                              <span className="h-2 w-2 rounded-full bg-rose-500 animate-ping" />
                            )}
                          </div>
                          <span className="text-[11px] text-rose-700 dark:text-rose-300 font-semibold">
                            {activeCricket.team2.overs ? `${activeCricket.team2.overs} ওভার` : (activeCricket.status === "LIVE" ? "ব্যাট করছে" : "")}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-black text-rose-700 dark:text-rose-300 font-mono">
                          {activeCricket.team2.score || "—"}
                        </p>
                        {activeCricket.liveDetails?.currentRunRate && (
                          <span className="text-[10px] text-zinc-500 font-bold">
                            CRR: {activeCricket.liveDetails.currentRunRate}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Live Target Equation & Ball by Ball Reel */}
                  {(activeCricket.liveDetails?.equationBn || activeCricket.statusNoteBn) && (
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 rounded-2xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200/60 dark:border-amber-900/40">
                      <div className="flex items-center gap-2 text-xs font-black text-amber-950 dark:text-amber-200">
                        <Sparkles className="h-4 w-4 text-amber-600 shrink-0" />
                        <span>
                          {activeCricket.liveDetails?.equationBn || activeCricket.statusNoteBn}
                        </span>
                      </div>

                      {/* Recent Balls */}
                      {activeCricket.liveDetails?.recentBalls && (
                        <div className="flex items-center gap-1.5 self-start sm:self-auto">
                          <span className="text-[10px] font-bold text-zinc-500 uppercase mr-1">চলমান ওভার:</span>
                          {activeCricket.liveDetails.recentBalls.map((b, i) => (
                            <span
                              key={i}
                              className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-black font-mono shadow-2xs ${
                                b === "W"
                                  ? "bg-rose-600 text-white animate-bounce"
                                  : b === "6"
                                  ? "bg-purple-600 text-white"
                                  : b === "4"
                                  ? "bg-blue-600 text-white"
                                  : b === "0"
                                  ? "bg-zinc-200 text-zinc-600 dark:bg-zinc-700 dark:text-zinc-300"
                                  : "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200"
                              }`}
                            >
                              {b}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Active Batters & Bowler Scorecard */}
                  {(activeCricket.liveDetails?.batter1 || activeCricket.liveDetails?.bowler) && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-1">
                      <div className="p-3 rounded-xl border border-zinc-200/80 bg-white dark:border-zinc-750 dark:bg-zinc-800/80 space-y-1">
                        <span className="text-[10px] font-black uppercase text-zinc-400">ক্রিজে আছেন (ব্যাটার)</span>
                        {activeCricket.liveDetails?.batter1 && (
                          <div className="flex justify-between font-bold text-zinc-900 dark:text-zinc-100">
                            <span>🏏 {activeCricket.liveDetails.batter1.nameBn} {activeCricket.liveDetails.batter1.isStriker ? "*" : ""}</span>
                            <span className="font-mono">{activeCricket.liveDetails.batter1.runs} ({activeCricket.liveDetails.batter1.balls} বল • ৪x{activeCricket.liveDetails.batter1.fours}, ৬x{activeCricket.liveDetails.batter1.sixes})</span>
                          </div>
                        )}
                        {activeCricket.liveDetails?.batter2 && (
                          <div className="flex justify-between font-medium text-zinc-700 dark:text-zinc-300">
                            <span>🏏 {activeCricket.liveDetails.batter2.nameBn}</span>
                            <span className="font-mono">{activeCricket.liveDetails.batter2.runs} ({activeCricket.liveDetails.batter2.balls} বল • ৪x{activeCricket.liveDetails.batter2.fours}, ৬x{activeCricket.liveDetails.batter2.sixes})</span>
                          </div>
                        )}
                      </div>

                      <div className="p-3 rounded-xl border border-zinc-200/80 bg-white dark:border-zinc-750 dark:bg-zinc-800/80 space-y-1">
                        <span className="text-[10px] font-black uppercase text-zinc-400">বোলিং করছেন</span>
                        {activeCricket.liveDetails?.bowler && (
                          <>
                            <div className="flex justify-between font-bold text-zinc-900 dark:text-zinc-100">
                              <span>🎯 {activeCricket.liveDetails.bowler.nameBn}</span>
                              <span className="font-mono">{activeCricket.liveDetails.bowler.overs} ওভার • {activeCricket.liveDetails.bowler.runs} রান • {activeCricket.liveDetails.bowler.wickets} উইকেট</span>
                            </div>
                            <p className="text-[11px] text-zinc-500">
                              ইকোনমি: {activeCricket.liveDetails.currentRunRate ? `${activeCricket.liveDetails.currentRunRate} (CRR)` : "—"} | মেডেন: {activeCricket.liveDetails.bowler.maidens}টি
                            </p>
                          </>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* FOOTBALL LIVE DISPLAY */}
            {sportsCategory === "football" && (
              <div className="space-y-3.5">
                {liveFootballList.length > 1 && (
                  <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-1">
                    <span className="text-[10px] font-bold text-zinc-400 uppercase shrink-0">ম্যাচ নির্বাচন:</span>
                    {liveFootballList.map((m, idx) => (
                      <button
                        key={m.id || idx}
                        onClick={() => setSelectedFootballIdx(idx)}
                        className={`px-3 py-1 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${
                          selectedFootballIdx === idx
                            ? "bg-rose-600 text-white border-rose-600 shadow-2xs"
                            : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 border-zinc-200 dark:bg-zinc-800 dark:border-zinc-700 dark:text-zinc-300"
                        }`}
                      >
                        {m.team1.shortName || m.team1.nameBn} বনাম {m.team2.shortName || m.team2.nameBn} {m.status === "LIVE" ? "🔴" : ""}
                      </button>
                    ))}
                  </div>
                )}

                <div className="rounded-3xl border border-rose-200/90 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-850 shadow-sm space-y-4">
                  <div className="flex items-center justify-between border-b border-zinc-100 pb-3 dark:border-zinc-800">
                    <div className="flex items-center gap-2">
                      <span className={`rounded-full text-white text-[10px] font-black px-2.5 py-0.5 ${activeFootball.status === "LIVE" ? "bg-rose-600 animate-pulse" : "bg-zinc-600"}`}>
                        {activeFootball.status === "LIVE" ? `🔴 ${activeFootball.minute || "LIVE"}` : activeFootball.status === "RECENT" ? "ম্যাচ সমাপ্ত" : "আসন্ন ম্যাচ"}
                      </span>
                      <span className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
                        {activeFootball.tournamentBn} • {activeFootball.venueBn}
                      </span>
                    </div>
                    <span className="text-xs font-bold text-emerald-600">
                      {activeFootball.statusNoteBn}
                    </span>
                  </div>

                  <div className="flex items-center justify-around py-3 bg-zinc-50 dark:bg-zinc-800/50 rounded-2xl">
                    <div className="text-center space-y-1">
                      <span className="text-4xl">{activeFootball.team1.flag || "⚽"}</span>
                      <h4 className="font-black text-sm text-zinc-900 dark:text-zinc-100">
                        {activeFootball.team1.nameBn}
                      </h4>
                    </div>

                    <div className="text-center px-4">
                      <p className="text-3xl sm:text-4xl font-black text-rose-600 font-mono tracking-wider">
                        {activeFootball.team1.goals ?? 0} - {activeFootball.team2.goals ?? 0}
                      </p>
                      <span className="text-[11px] text-zinc-400 font-bold block mt-1">
                        {activeFootball.minute ? `মিনিট: ${activeFootball.minute}` : activeFootball.statusNoteBn}
                      </span>
                    </div>

                    <div className="text-center space-y-1">
                      <span className="text-4xl">{activeFootball.team2.flag || "⚽"}</span>
                      <h4 className="font-black text-sm text-zinc-900 dark:text-zinc-100">
                        {activeFootball.team2.nameBn}
                      </h4>
                    </div>
                  </div>

                  {activeFootball.scorersBn && activeFootball.scorersBn.length > 0 && (
                    <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 text-xs text-rose-900 dark:text-rose-200 flex items-center gap-2">
                      <span>⚡</span>
                      <p className="font-semibold">গোলদাতা: {activeFootball.scorersBn.join(", ")}</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Link to Full Sports Portal */}
            <div className="flex items-center justify-between pt-1">
              <Link
                href="/sports"
                className="inline-flex items-center gap-1 text-xs font-black text-rose-700 hover:text-rose-800 dark:text-rose-300"
              >
                <span>বিপিএল পয়েন্ট টেবিল, আইসিসি ক্রিকেট ও প্রিমিয়ার লিগ বিস্তারিত দেখুন</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </Link>
              <span className="text-[10px] text-zinc-400">
                উৎস: ইএসপিএন (ESPN) ও ক্রিকেট লাইভ ফিড
              </span>
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* TAB 2: NIGHT OWL & 24/7 ESSENTIALS */}
        {/* ============================================================== */}
        {activeTab === "night" && (
          <div className="pt-6 space-y-4 animate-fade-in">
            {/* Top Bar with Filter Chips & Link */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-1">
                <button
                  onClick={() => setNightFilter("all")}
                  className={`rounded-xl px-3 py-1 text-xs font-bold whitespace-nowrap transition-all ${
                    nightFilter === "all"
                      ? "bg-indigo-600 text-white shadow-2xs"
                      : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
                  }`}
                >
                  সব স্থান ({NIGHT_ITEMS.length})
                </button>
                <button
                  onClick={() => setNightFilter("pharmacy")}
                  className={`rounded-xl px-3 py-1 text-xs font-bold whitespace-nowrap transition-all ${
                    nightFilter === "pharmacy"
                      ? "bg-indigo-600 text-white shadow-2xs"
                      : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
                  }`}
                >
                  💊 ফার্মেসি (৩)
                </button>
                <button
                  onClick={() => setNightFilter("hospital")}
                  className={`rounded-xl px-3 py-1 text-xs font-bold whitespace-nowrap transition-all ${
                    nightFilter === "hospital"
                      ? "bg-indigo-600 text-white shadow-2xs"
                      : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
                  }`}
                >
                  🏥 জরুরি ট্রমা কেয়ার (২)
                </button>
                <button
                  onClick={() => setNightFilter("food")}
                  className={`rounded-xl px-3 py-1 text-xs font-bold whitespace-nowrap transition-all ${
                    nightFilter === "food"
                      ? "bg-indigo-600 text-white shadow-2xs"
                      : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
                  }`}
                >
                  🍲 গভীর রাতের খাবার (২)
                </button>
                <button
                  onClick={() => setNightFilter("fuel")}
                  className={`rounded-xl px-3 py-1 text-xs font-bold whitespace-nowrap transition-all ${
                    nightFilter === "fuel"
                      ? "bg-indigo-600 text-white shadow-2xs"
                      : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
                  }`}
                >
                  ⛽ ফিলিং স্টেশন (১)
                </button>
              </div>

              <Link
                href="/search?openNow=true"
                className="text-xs font-bold text-indigo-600 hover:underline inline-flex items-center gap-1 dark:text-indigo-400 shrink-0"
              >
                <span>{lang === "bn" ? "সব ২৪/৭ স্পট দেখুন" : "View All 24/7 Spots"}</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {filteredNightItems.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-zinc-200/90 bg-zinc-50/60 p-4 flex flex-col justify-between hover:border-indigo-300 hover:bg-white dark:border-zinc-800 dark:bg-zinc-850 transition-all"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded-full dark:bg-indigo-950 dark:text-indigo-300">
                        {item.type}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-100/80 px-2 py-0.5 rounded-full dark:bg-emerald-950 dark:text-emerald-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        <span>২৪ ঘণ্টা খোলা</span>
                      </span>
                    </div>
                    <h3 className="font-bold text-sm text-zinc-900 dark:text-zinc-100">
                      {item.name}
                    </h3>
                    <p className="text-[11px] text-zinc-500 flex items-center gap-1">
                      <MapPin className="h-3 w-3 text-zinc-400 shrink-0" />
                      <span>{item.area}</span>
                    </p>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 pt-1 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <div className="mt-4 pt-2.5 border-t border-zinc-200/60 dark:border-zinc-750 flex items-center justify-between">
                    <a
                      href={`tel:${item.phone}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 hover:text-emerald-800 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-3 py-1 rounded-xl transition-colors"
                    >
                      <Phone className="h-3.5 w-3.5 text-emerald-600" />
                      <span>{lang === "bn" ? "কল করুন" : "Call"}</span>
                    </a>
                    <Link
                      href={`/business/${item.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 hover:underline dark:text-indigo-400"
                    >
                      <span>{lang === "bn" ? "রুট ও দিকনির্দেশ" : "Route Guide"}</span>
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* TAB 3: LIVE ROAD TRAFFIC & CONGESTION */}
        {/* ============================================================== */}
        {activeTab === "traffic" && (
          <div className="pt-6 space-y-4 animate-fade-in">
            <div className="flex items-center justify-between">
              <p className="text-xs text-zinc-500">
                {lang === "bn"
                  ? "ঢাকার প্রধান সড়ক করিডোরের লাইভ জ্যাম পরিস্থিতি দেখে রুট ঠিক করুন:"
                  : "Live road congestion across major Dhaka arterial roads:"}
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
                  className="rounded-xl bg-emerald-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-40 transition-all shadow-xs"
                >
                  {lang === "bn" ? "আপডেট" : "Submit"}
                </button>
              </form>
            </div>
            {trafficToast && (
              <div className="rounded-xl bg-emerald-600 p-2 text-center text-xs font-bold text-white shadow-sm">
                ✓ ট্রাফিক তথ্য সফলভাবে আপডেট হয়েছে! ধন্যবাদ।
              </div>
            )}
          </div>
        )}

        {/* ============================================================== */}
        {/* TAB 4: CONSOLIDATED EMERGENCY 999 & LIFELINE HELPLINES */}
        {/* ============================================================== */}
        {activeTab === "emergency" && (
          <div className="pt-6 space-y-5 animate-fade-in">
            {/* National 999 Hero Banner */}
            <div className="rounded-3xl bg-gradient-to-r from-rose-600 via-red-600 to-rose-700 text-white p-5 sm:p-6 shadow-md relative overflow-hidden">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 relative z-10">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-white/20 px-3 py-0.5 text-[11px] font-black uppercase tracking-wider text-rose-100 backdrop-blur-md">
                      টোল-ফ্রি জাতীয় হেল্পলাইন
                    </span>
                    <span className="text-xs text-rose-100 font-bold">২৪ ঘণ্টা / ৭ দিন</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-white">
                    জরুরি পুলিশ, ফায়ার সার্ভিস বা অ্যাম্বুলেন্স: ৯৯৯
                  </h3>
                  <p className="text-xs sm:text-sm text-rose-100 leading-relaxed max-w-2xl">
                    যেকোনো মোবাইল অপারেটর থেকে কোনো ব্যালেন্স ছাড়াই কল করা যায়। যেকোনো জীবনরক্ষাকারী বিপদে তাৎক্ষণিক কল করুন।
                  </p>
                </div>

                <a
                  href="tel:999"
                  className="shrink-0 inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-7 py-3.5 text-base font-black text-rose-600 shadow-xl hover:bg-rose-50 active:scale-95 transition-all"
                >
                  <PhoneCall className="h-5 w-5 text-rose-600 animate-pulse" />
                  <span>কল করুন: ৯৯৯</span>
                </a>
              </div>
            </div>

            {/* Essential National Helplines Grid */}
            <div className="space-y-2">
              <h4 className="text-xs font-black uppercase tracking-wider text-zinc-500">
                সরকারি জরুরি ও নাগরিক সহায়তা হটলাইনসমূহ:
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {EMERGENCY_HELPLINES.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-zinc-200/90 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-850 flex flex-col justify-between hover:border-rose-300 dark:hover:border-rose-900/60 transition-all space-y-3"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-2xl font-black text-rose-600 dark:text-rose-400 font-mono">
                          📞 {item.number}
                        </span>
                        <span className="rounded-full bg-rose-50 text-rose-700 dark:bg-rose-950 dark:text-rose-300 text-[10px] font-bold px-2.5 py-0.5 border border-rose-200 dark:border-rose-900">
                          {item.badgeBn}
                        </span>
                      </div>
                      <h4 className="text-xs font-black text-zinc-900 dark:text-zinc-100 mt-2">
                        {item.titleBn}
                      </h4>
                      <p className="text-[11px] text-zinc-600 dark:text-zinc-400 mt-1 leading-relaxed">
                        {item.descBn}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2.5 border-t border-zinc-100 dark:border-zinc-800">
                      <span className="text-[10px] text-zinc-500 font-medium">{item.hours}</span>
                      <a
                        href={`tel:${item.number}`}
                        className="inline-flex items-center gap-1 rounded-full bg-rose-600 hover:bg-rose-700 px-3.5 py-1 text-xs font-bold text-white shadow-2xs transition-colors"
                      >
                        <PhoneCall className="h-3 w-3" />
                        <span>কল করুন</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Emergency Department Navigators */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <Link
                href="/blood"
                className="rounded-2xl border border-zinc-200/90 bg-white p-4 hover:border-rose-300 dark:border-zinc-800 dark:bg-zinc-850 transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center dark:bg-rose-950/50">
                    <HeartPulse className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-xs sm:text-sm text-zinc-900 dark:text-zinc-100">
                      জরুরি রক্তের রিকুয়েস্ট বোর্ড
                    </h4>
                    <p className="text-[11px] text-zinc-500">লাইভ ডোনার ও রক্তের প্রয়োজন</p>
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 text-zinc-400 group-hover:text-rose-600 transition-colors" />
              </Link>

              <Link
                href="/ambulance"
                className="rounded-2xl border border-zinc-200/90 bg-white p-4 hover:border-emerald-300 dark:border-zinc-800 dark:bg-zinc-850 transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center dark:bg-emerald-950/50">
                    <Hospital className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-xs sm:text-sm text-zinc-900 dark:text-zinc-100">
                      লাইভ অ্যাম্বুলেন্স ট্র্যাকার
                    </h4>
                    <p className="text-[11px] text-zinc-500">আইসিইউ, কার্ডিয়াক ও লাশবাহী ফ্লীট</p>
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 text-zinc-400 group-hover:text-emerald-600 transition-colors" />
              </Link>

              <Link
                href="/search?category=police"
                className="rounded-2xl border border-zinc-200/90 bg-white p-4 hover:border-blue-300 dark:border-zinc-800 dark:bg-zinc-850 transition-all flex items-center justify-between group"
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
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* TAB 5: CITY UTILITY DISRUPTIONS (POWER, GAS, WATER) (NEW!) */}
        {/* ============================================================== */}
        {activeTab === "utilities" && (
          <div className="pt-6 space-y-4 animate-fade-in">
            <div className="flex items-center justify-between">
              <p className="text-xs text-zinc-500">
                {lang === "bn"
                  ? "বিদ্যুৎ সরবরাহ, তিতাস গ্যাসের চাপ ও ওয়াসার পানির গাড়ির লাইভ স্ট্যাটাস:"
                  : "Live status of electricity grid, gas pressure and water supply:"}
              </p>
              <Link
                href="/electricity"
                className="text-xs font-bold text-amber-700 hover:underline dark:text-amber-400 flex items-center gap-1"
              >
                <span>সম্পূর্ণ লোডশেডিং শিডিউল দেখুন</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {UTILITY_STATUS.map((u, i) => (
                <div
                  key={i}
                  className={`rounded-2xl border p-4 flex flex-col justify-between space-y-3 ${u.color}`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {u.icon}
                        <h4 className="font-black text-sm text-zinc-900 dark:text-zinc-100">
                          {u.agencyBn}
                        </h4>
                        <span className="text-[10px] text-zinc-500 font-semibold">({u.serviceType})</span>
                      </div>
                      <span className="text-xs font-bold font-mono">
                        {u.statusBn}
                      </span>
                    </div>

                    <p className="text-xs text-zinc-700 dark:text-zinc-300 mt-2 leading-relaxed">
                      {u.noticeBn}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-zinc-200/60 dark:border-zinc-800 text-xs">
                    <span className="text-zinc-500 font-medium">অভিযোগ হটলাইন:</span>
                    <a
                      href={`tel:${u.hotline}`}
                      className="inline-flex items-center gap-1 font-black text-zinc-900 dark:text-white bg-white dark:bg-zinc-800 px-3 py-1 rounded-xl border border-zinc-200 dark:border-zinc-700 hover:border-amber-400"
                    >
                      <Phone className="h-3 w-3 text-amber-600" />
                      <span>{u.hotline}</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* TAB 6: LIVE CITIZEN NOTICES (GROUND BULLETINS) */}
        {/* ============================================================== */}
        {activeTab === "notices" && (
          <div className="pt-6 space-y-4 animate-fade-in">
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
                      <span className="text-[10px] font-bold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full dark:bg-blue-950 dark:text-blue-300">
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
                      className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-700 font-bold dark:text-blue-400 transition-colors"
                    >
                      <ThumbsUp className="h-3 w-3" />
                      <span>{n.upvotes} সহায়ক</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {noticeToast && (
              <div className="rounded-xl bg-blue-600 p-2 text-center text-xs font-bold text-white shadow-xs">
                ✓ আপনার নোটিশ লাইভ পোস্ট হয়েছে! ধন্যবাদ।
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
                  className="w-full rounded-xl border border-zinc-200 p-2.5 bg-zinc-50 dark:bg-zinc-800 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 focus:outline-hidden focus:ring-1 focus:ring-blue-500"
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
                  className="w-full rounded-xl border border-zinc-200 p-2.5 bg-zinc-50 dark:bg-zinc-800 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 focus:outline-hidden focus:ring-1 focus:ring-blue-500"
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
                  className="w-full rounded-xl border border-zinc-200 p-2.5 bg-zinc-50 dark:bg-zinc-800 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 focus:outline-hidden focus:ring-1 focus:ring-blue-500"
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
                  className="rounded-xl bg-blue-600 px-5 py-2 font-bold text-white hover:bg-blue-700 disabled:opacity-50 transition-colors"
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
