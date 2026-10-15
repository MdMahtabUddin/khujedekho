// components/CityLiveHub.tsx - Live City Pulse, Traffic, 24/7 Essentials & Emergency Lifeline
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
  const [activeTab, setActiveTab] = useState<"night" | "traffic" | "emergency" | "notices">("night");
  const [nightFilter, setNightFilter] = useState<string>("all");

  // Traffic State
  const [routes, setRoutes] = useState<RouteTraffic[]>([
    {
      id: "rt-metro",
      roadNameBn: "🚊 মেট্রোরেল (উত্তরা ⇋ মতিঝিল)",
      roadNameEn: "Metro Rail MRT Line-6",
      status: "clear",
      statusTextBn: "🟢 জ্যামমুক্ত ও সুপারফাস্ট",
      statusTextEn: "Fast & Smooth (Every 6m)",
      updatedMinsAgo: 3,
      tipBn: "সবচেয়ে দ্রুত ও জ্যামহীন যাতায়াতের জন্য মেট্রোরেল ব্যবহার করুন।",
      tipEn: "Fastest way across Dhaka right now.",
    },
    {
      id: "rt-expressway",
      roadNameBn: "🌉 এলিভেটেড এক্সপ্রেসওয়ে (কাওলা ⇋ ফার্মগেট)",
      roadNameEn: "Dhaka Elevated Expressway",
      status: "clear",
      statusTextBn: "🟢 নির্বিঘ্ন চলাচল (১০-১২ মিনিট)",
      statusTextEn: "Express Flow 10-12 mins",
      updatedMinsAgo: 5,
      tipBn: "বিমানবন্দর থেকে ফার্মগেট/তেজগাঁও সরাসরি ফ্লাইওভারে সিগন্যালমুক্ত।",
      tipEn: "Non-stop signal free from airport to Tejgaon.",
    },
    {
      id: "rt-mirpur",
      roadNameBn: "🚗 মিরপুর রোড (মিরপুর ১০ ⇋ সায়েন্সল্যাব)",
      roadNameEn: "Mirpur Road",
      status: "moderate",
      statusTextBn: "🟡 মাঝারি ট্রাফিক (ধীরগতি)",
      statusTextEn: "Moderate Slow Traffic",
      updatedMinsAgo: 8,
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
      updatedMinsAgo: 6,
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
      updatedMinsAgo: 11,
      tipBn: "নতুনবাজার ও বাড্ডা মোড়ে দীর্ঘ সিগন্যাল, সম্ভব হলে হাতিরঝিল ব্যবহার করুন।",
      tipEn: "Avoid Badda junction if possible.",
    },
    {
      id: "rt-hatirjheel",
      roadNameBn: "🌊 হাতিরঝিল চক্রাকার বাস ও ওয়াটার ট্যাক্সি",
      roadNameEn: "Hatirjheel Water Taxi & Circular Bus",
      status: "clear",
      statusTextBn: "🟢 নিয়মিত সার্ভিস চালু",
      statusTextEn: "Fast & Regular Boats",
      updatedMinsAgo: 4,
      tipBn: "এফডিসি থেকে রামপুরা/বাড্ডা যেতে ওয়াটার ট্যাক্সি প্রতি ৮ মিনিটে ছাড়ছে।",
      tipEn: "Boats running every 8 minutes.",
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
      name: "কুর্মিটোলা জেনারেল হাসপাতাল",
      nameEn: "Kurmitola General Hospital",
      category: "hospital",
      type: "🏥 সরকারি জরুরি সেবা",
      area: "বিমানবন্দর সড়ক, কুর্মিটোলা",
      slug: "kurmitola-general-hospital",
      desc: "উত্তরা-বনানী অঞ্চলের জন্য ২৪ ঘণ্টা জরুরি ক্যাজুয়াল্টি ও অ্যাম্বুলেন্স।",
      phone: "02-55062371",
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
      area: "বিমানবন্দর সড়ক, ঢাকা",
      slug: "trust-filling-station-airport",
      desc: "সারারাত অকটেন, পেট্রোল, ডিজেল ও টায়ার প্রেশার চেক পয়েন্ট সচল।",
      phone: "01713-112233",
    },
  ];

  const filteredNightItems =
    nightFilter === "all"
      ? NIGHT_ITEMS
      : NIGHT_ITEMS.filter((item) => item.category === nightFilter);

  // Consolidated National Helplines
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
              {lang === "bn" ? "লাইভ ট্রাফিক, ২৪/৭ সেবা ও জরুরি ৯৯৯ হেল্পলাইন" : "Real-time Traffic, 24/7 Places & Emergency 999"}
            </h2>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
              {lang === "bn"
                ? "মধ্যরাতে খোলা ফার্মেসি ও হাসপাতাল, প্রধান সড়কের লাইভ ট্রাফিক কন্ডিশন ও জাতীয় জরুরি সেবা।"
                : "Night pharmacies, road congestion status, emergency helplines & community updates."}
            </p>
          </div>

          {/* Clean Segmented Tab Bar (4 distinct tabs - no duplication) */}
          <div className="flex items-center gap-1 bg-zinc-100 p-1.5 rounded-2xl dark:bg-zinc-800 overflow-x-auto scrollbar-none self-start md:self-auto shadow-inner">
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
              <span>{lang === "bn" ? "🚨 জরুরি ৯৯৯ ও হেল্পলাইন" : "Emergency 999"}</span>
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

        {/* Quick Utility Shortcut Ribbon */}
        <div className="flex items-center gap-2 overflow-x-auto py-2.5 border-b border-zinc-100 dark:border-zinc-800 scrollbar-none text-xs">
          <span className="font-bold text-zinc-400 shrink-0 text-[11px]">অন্যান্য নাগরিক সার্ভিস:</span>
          <Link
            href="/metro"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-teal-50 hover:bg-teal-100 text-teal-900 border border-teal-200 px-3 py-1 font-bold dark:bg-teal-950/40 dark:border-teal-800 dark:text-teal-300 transition-colors shrink-0"
          >
            <span>🚊 মেট্রোরেল সময় ও ভাড়া</span>
          </Link>
          <Link
            href="/trains"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 px-3 py-1 font-bold dark:bg-amber-950/40 dark:border-amber-800 dark:text-amber-300 transition-colors shrink-0"
          >
            <span>🚆 রেলওয়ে লাইভ ট্রেন ট্র্যাকার</span>
          </Link>
          <Link
            href="/buses"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-blue-50 hover:bg-blue-100 text-blue-900 border border-blue-200 px-3 py-1 font-bold dark:bg-blue-950/40 dark:border-blue-800 dark:text-blue-300 transition-colors shrink-0"
          >
            <span>🚌 ঢাকা বাস রুট ও সিগন্যাল</span>
          </Link>
          <Link
            href="/flights"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-sky-50 hover:bg-sky-100 text-sky-900 border border-sky-200 px-3 py-1 font-bold dark:bg-sky-950/40 dark:border-sky-800 dark:text-sky-300 transition-colors shrink-0"
          >
            <span>✈️ বিমানবন্দর ফ্লাইট শিডিউল</span>
          </Link>
          <Link
            href="/launches"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-cyan-50 hover:bg-cyan-100 text-cyan-900 border border-cyan-200 px-3 py-1 font-bold dark:bg-cyan-950/40 dark:border-cyan-800 dark:text-cyan-300 transition-colors shrink-0"
          >
            <span>🚢 সদরঘাট লঞ্চ ও ফেরি কিউ</span>
          </Link>
          <Link
            href="/tolls"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-orange-50 hover:bg-orange-100 text-orange-900 border border-orange-200 px-3 py-1 font-bold dark:bg-orange-950/40 dark:border-orange-800 dark:text-orange-300 transition-colors shrink-0"
          >
            <span>🌉 পদ্মা সেতু ও এক্সপ্রেসওয়ে টোল</span>
          </Link>
        </div>

        {/* ============================================================== */}
        {/* TAB 1: NIGHT OWL & 24/7 ESSENTIALS */}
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
                  🏥 জরুরি হাসপাতাল (৩)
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
        {/* TAB 2: LIVE TRAFFIC & TRANSIT CONDITIONS */}
        {/* ============================================================== */}
        {activeTab === "traffic" && (
          <div className="pt-6 space-y-4 animate-fade-in">
            <div className="flex items-center justify-between">
              <p className="text-xs text-zinc-500">
                {lang === "bn"
                  ? "ঢাকার প্রধান রুট ও এক্সপ্রেসওয়ের লাইভ জ্যাম পরিস্থিতি দেখে বের হোন:"
                  : "Live congestion updates across major routes & metro corridors:"}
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
        {/* TAB 3: CONSOLIDATED EMERGENCY 999 & LIFELINE HELPLINES */}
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
                href="/hospitals"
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
                    <p className="text-[11px] text-zinc-500">আইসিইউ ও ট্রমা সেন্টার তালিকা</p>
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 text-zinc-400 group-hover:text-rose-600 transition-colors" />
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

              <Link
                href="/ambulance"
                className="rounded-2xl border border-zinc-200/90 bg-white p-4 hover:border-emerald-300 dark:border-zinc-800 dark:bg-zinc-850 transition-all flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center dark:bg-emerald-950/50">
                    <HeartPulse className="h-5 w-5" />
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
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* TAB 4: LIVE CITIZEN NOTICES (GROUND BULLETINS) */}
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
