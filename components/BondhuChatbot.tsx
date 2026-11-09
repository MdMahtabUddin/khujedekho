"use client";

// components/BondhuChatbot.tsx - Intelligent Civic & Platform Assistant "Bondhu" (বন্ধু AI)
import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { queryBondhu, BondhuResponse, BondhuLink } from "@/lib/bondhuKnowledge";
import {
  MessageSquare,
  X,
  Send,
  RotateCcw,
  Sparkles,
  Bot,
  ExternalLink,
  ChevronRight,
  Volume2,
  VolumeX,
  ArrowRight,
  HelpCircle,
  TrendingUp,
  Coins,
  Briefcase,
  Train,
  Hospital,
  Receipt,
  ShieldCheck,
  Check,
} from "lucide-react";

interface ChatMessage {
  id: string;
  sender: "user" | "bondhu";
  text: string;
  links?: BondhuLink[];
  suggestions?: string[];
  timestamp: string;
}

const QUICK_PROMPTS = [
  { label: "🛒 আজকের কাঁচাবাজার দর", query: "আজকের কাঁচাবাজার দরদাম" },
  { label: "🥇 স্বর্ণের দাম (BAJUS)", query: "আজকের স্বর্ণের দাম কত?" },
  { label: "💵 ডলার ও রেমিট্যান্স রেট", query: "১ ডলার সমান কত টাকা ও রেমিট্যান্স রেট" },
  { label: "💼 সরকারি চাকরির খবর", query: "সরকারি চাকরির সার্কুলার ও পরীক্ষার তারিখ" },
  { label: "🚇 মেট্রোরেল শিডিউল ও ভাড়া", query: "মেট্রোরেল সময়সূচী ও ভাড়া" },
  { label: "🛂 ই-পাসপোর্ট ফি কত?", query: "ই-পাসপোর্ট ফি কত?" },
  { label: "🏥 জরুরি রক্ত ও হাসপাতাল", query: "জরুরি হাসপাতাল ও আইসিইউ হেল্পলাইন" },
  { label: "🏢 আজ কোন মার্কেট বন্ধ?", query: "আজকের মার্কেট ছুটির তালিকা" },
  { label: "🎟️ প্রাইজবন্ড ড্র চেকার", query: "প্রাইজবন্ড ড্র রেজাল্ট ও চেকার" },
  { label: "🚓 অনলাইন জিডি করার নিয়ম", query: "মোবাইল হারালে অনলাইন জিডি করার নিয়ম" },
  { label: "🚗 বিআরটিএ ড্রাইভিং লাইসেন্স", query: "বিআরটিএ ড্রাইভিং লাইসেন্স ফি" },
];

function renderBoldSpans(line: string) {
  const parts = line.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-black text-emerald-950 dark:text-emerald-300">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

function renderFormattedMessage(text: string) {
  const lines = text.split("\n");
  return (
    <div className="space-y-1.5 text-xs sm:text-[12.5px] leading-relaxed">
      {lines.map((line, idx) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={idx} className="h-1.5" />;

        // Bullet list item (• or -)
        if (trimmed.startsWith("•") || trimmed.startsWith("-")) {
          const content = trimmed.substring(1).trim();
          return (
            <div key={idx} className="flex items-start gap-2 pl-1">
              <span className="text-emerald-600 dark:text-emerald-400 font-black mt-0.5 shrink-0 select-none">•</span>
              <div className="flex-1">{renderBoldSpans(content)}</div>
            </div>
          );
        }

        // Numbered list item (1. 2. etc.)
        const numMatch = trimmed.match(/^(\d+[\.\)])\s*(.*)$/);
        if (numMatch) {
          return (
            <div key={idx} className="flex items-start gap-2 pl-1">
              <span className="text-emerald-700 dark:text-emerald-400 font-black shrink-0 select-none">{numMatch[1]}</span>
              <div className="flex-1">{renderBoldSpans(numMatch[2])}</div>
            </div>
          );
        }

        return (
          <p key={idx}>
            {renderBoldSpans(line)}
          </p>
        );
      })}
    </div>
  );
}

export function BondhuChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasOpenedBefore, setHasOpenedBefore] = useState(false);
  const [showWelcomeBubble, setShowWelcomeBubble] = useState(true);
  const [isSpeechEnabled, setIsSpeechEnabled] = useState(false);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: "welcome-1",
      sender: "bondhu",
      text: "আসসালামু আলাইকুম! খুঁজেদেখো সহকারী **'বন্ধু AI'**-তে আপনাকে স্বাগতম। 😊\n\n**আমি কীভাবে আপনার উপকার করতে পারি?**\n\nআমি আপনাকে বাংলাদেশের নির্ভরযোগ্য ও লাইভ নাগরিক তথ্য দিতে সর্বদা প্রস্তুত। আপনি আমাকে যেকোনো প্রশ্ন করতে পারেন অথবা নিচের লাইভ সার্ভিসগুলো দেখতে পারেন:\n• 🛒 **কাঁচাবাজারের লাইভ দরদাম** — চাল, ডাল, আলু, পেঁয়াজ, ডিম, তেল ও মাংসের রেট\n• 🥇 **স্বর্ণ ও মুদ্রা দর** — বাজুস (BAJUS) স্বর্ণের দাম ও ডলার/রেমিট্যান্সের লাইভ রেট\n• 💼 **সরকারি চাকরির খবর** — পেট্রোবাংলা, চট্টগ্রাম বন্দর, বিসিআইসিসহ মেগা সার্কুলার\n• 🚇 **মেট্রোরেল ও যাতায়াত** — ঢাকা মেট্রোরেল ও ট্রেনের সময়সূচী এবং স্টেশন ভাড়া\n• 🏥 **জরুরি স্বাস্থ্য ও রক্ত** — সরকারি হাসপাতাল, ২৪/৭ অ্যাম্বুলেন্স ও ব্লাড ডোনার\n• 🛂 **পাসপোর্ট ও নাগরিক সেবা** — ই-পাসপোর্ট ফি, ড্রাইভিং লাইসেন্স ও অনলাইন জিডি\n\nনিচের যেকোনো বাটনে চাপুন অথবা আপনার প্রশ্নটি নিচে লিখে জানান!",
      links: [
        { label: "🛒 আজকের কাঁচাবাজার দর", href: "/bajaar", icon: "🛒" },
        { label: "🥇 স্বর্ণ ও ডলারের রেট", href: "/gold", icon: "🥇" },
        { label: "💼 সরকারি চাকরির মেগা সার্কুলার", href: "/gov-services?tab=jobs", icon: "💼" },
        { label: "🚇 মেট্রোরেল সময়সূচী ও ভাড়া", href: "/metro", icon: "🚇" },
        { label: "🛂 ই-পাসপোর্ট ফি ও ক্যালকুলেটর", href: "/gov-services?tab=passport", icon: "🛂" },
        { label: "🏥 জরুরি রক্ত ও হাসপাতাল", href: "/hospitals", icon: "🏥" },
      ],
      suggestions: [
        "আজকের কাঁচাবাজার দর",
        "স্বর্ণের দাম কত?",
        "ডলার রেট কত?",
        "নতুন সরকারি চাকরি",
        "মেট্রোরেল সময়সূচী",
        "পাসপোর্ট ফি কত?",
      ],
      timestamp: "এখন",
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen, isTyping]);

  // Global event listener to open chatbot from anywhere
  useEffect(() => {
    const handleOpenBondhu = () => setIsOpen(true);
    window.addEventListener("open-bondhu", handleOpenBondhu);
    return () => window.removeEventListener("open-bondhu", handleOpenBondhu);
  }, []);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setHasOpenedBefore(true);
      setShowWelcomeBubble(false);
      setTimeout(() => {
        inputRef.current?.focus();
      }, 200);
    }
  }, [isOpen]);

  // Welcome bubble auto-dismiss on timer
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowWelcomeBubble(false);
    }, 14000);
    return () => clearTimeout(timer);
  }, []);

  const handleSpeak = (text: string) => {
    if (!isSpeechEnabled || typeof window === "undefined" || !("speechSynthesis" in window)) {
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const plainText = text.replace(/\*\*/g, "").replace(/•/g, "");
      const utterance = new SpeechSynthesisUtterance(plainText);
      utterance.lang = "bn-BD";
      utterance.rate = 1.0;
      window.speechSynthesis.speak(utterance);
    } catch {
      // SpeechSynthesis fails silently on unsupported browsers
    }
  };

  const handleSend = (textToSend?: string) => {
    const query = (textToSend || inputText).trim();
    if (!query) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: query,
      timestamp: new Date().toLocaleTimeString("bn-BD", { hour: "numeric", minute: "numeric", hour12: true }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText("");
    setIsTyping(true);

    // Natural AI thinking simulation (300-450ms)
    setTimeout(() => {
      const response: BondhuResponse = queryBondhu(query);
      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: "bondhu",
        text: response.answer,
        links: response.links,
        suggestions: response.suggestions,
        timestamp: new Date().toLocaleTimeString("bn-BD", { hour: "numeric", minute: "numeric", hour12: true }),
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
      handleSpeak(response.answer);
    }, 380);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleResetChat = () => {
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        sender: "bondhu",
        text: "আসসালামু আলাইকুম! আলাপ রিসেট করা হয়েছে। আমি **বন্ধু AI** — খুঁজেদেখো প্ল্যাটফর্মের সার্বক্ষণিক ডিজিটাল সহকারী।\n\n**আমি কীভাবে আপনার উপকার করতে পারি?** কাঁচাবাজারের লাইভ দরদাম, স্বর্ণের রেট, সরকারি চাকরির খবর, ট্রানজিট শিডিউল বা নাগরিক সেবা নিয়ে আমাকে যেকোনো প্রশ্ন করতে পারেন!",
        links: [
          { label: "🛒 আজকের কাঁচাবাজার দর", href: "/bajaar", icon: "🛒" },
          { label: "🥇 স্বর্ণ ও ডলারের রেট", href: "/gold", icon: "🥇" },
          { label: "💼 সরকারি চাকরির মেগা সার্কুলার", href: "/gov-services?tab=jobs", icon: "💼" },
          { label: "🚇 মেট্রোরেল সময়সূচী ও ভাড়া", href: "/metro", icon: "🚇" },
        ],
        suggestions: ["আজকের কাঁচাবাজার দর", "স্বর্ণের দাম কত?", "ডলার রেট কত?", "নতুন সরকারি চাকরি"],
        timestamp: "এখন",
      },
    ]);
  };

  return (
    <>
      {/* ===================================================================== */}
      {/* 1. FLOATING ACTION TRIGGER BUTTON (BOTTOM-RIGHT)                      */}
      {/* ===================================================================== */}
      <div className="fixed bottom-20 md:bottom-6 right-4 sm:right-6 z-50 flex flex-col items-end">
        {/* Proactive Floating Bubble (desktop/tablet only when closed) */}
        {!isOpen && showWelcomeBubble && !hasOpenedBefore && (
          <div className="hidden sm:flex items-center gap-2.5 mb-2.5 p-3.5 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md border border-emerald-500/50 rounded-2xl shadow-xl shadow-emerald-600/15 text-xs font-bold text-zinc-900 dark:text-zinc-100 animate-in fade-in slide-in-from-bottom-2 duration-300 max-w-sm">
            <span className="flex h-2.5 w-2.5 relative shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-80" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
            </span>
            <span className="leading-snug">
              👋 হাই! আমি <strong className="text-emerald-700 dark:text-emerald-400 font-black">বন্ধু AI</strong>। আজকের বাজার দর, স্বর্ণের রেট বা সরকারি সেবা জানতে ক্লিক করুন!
            </span>
            <button
              onClick={() => setShowWelcomeBubble(false)}
              className="ml-1 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 p-0.5 rounded-lg cursor-pointer shrink-0"
              title="বন্ধ করুন"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Trigger Button with Glowing Ring */}
        <button
          onClick={() => setIsOpen((prev) => !prev)}
          className={`group relative flex items-center gap-2.5 px-4 sm:px-4.5 py-3 rounded-full shadow-2xl transition-all duration-300 cursor-pointer active:scale-95 ${
            isOpen
              ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 ring-4 ring-zinc-500/30"
              : "bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 text-white ring-4 ring-emerald-500/30 hover:ring-emerald-400/50 hover:shadow-emerald-600/40 hover:scale-105"
          }`}
          aria-label={isOpen ? "বন্ধু চ্যাটবট বন্ধ করুন" : "বন্ধু চ্যাটবট খুলুন"}
        >
          {isOpen ? (
            <>
              <X className="h-5 w-5" />
              <span className="text-xs font-black tracking-wide">বন্ধ করুন</span>
            </>
          ) : (
            <>
              <div className="relative">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 backdrop-blur-xs shadow-inner">
                  <Bot className="h-4.5 w-4.5 text-white" />
                </div>
                <span className="absolute -top-0.5 -right-0.5 flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-300 opacity-80" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-400 ring-2 ring-emerald-700" />
                </span>
              </div>
              <div className="flex flex-col text-left">
                <span className="text-xs font-black tracking-wide leading-tight flex items-center gap-1">
                  <span>বন্ধু AI</span>
                  <Sparkles className="h-3 w-3 text-amber-300 animate-pulse" />
                </span>
                <span className="text-[10px] text-emerald-100 font-bold leading-none">
                  সহকারী • লাইভ
                </span>
              </div>
            </>
          )}
        </button>
      </div>

      {/* ===================================================================== */}
      {/* 2. CHATBOT WINDOW MODAL / DRAWER                                      */}
      {/* ===================================================================== */}
      {isOpen && (
        <div className="fixed bottom-36 md:bottom-22 right-3 sm:right-6 z-50 w-[calc(100vw-24px)] sm:w-[440px] max-h-[78vh] sm:max-h-[640px] h-[600px] bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-200 backdrop-blur-md">
          {/* Header with Glowing Modern AI Theme */}
          <div className="p-4 bg-gradient-to-r from-emerald-950 via-zinc-950 to-teal-950 text-white flex items-center justify-between border-b border-emerald-500/20 shrink-0">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="h-10.5 w-10.5 rounded-2xl bg-gradient-to-br from-emerald-400 via-teal-500 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-emerald-500/20">
                  <Bot className="h-6 w-6" />
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 flex h-3.5 w-3.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-80" />
                  <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-400 border-2 border-zinc-950" />
                </span>
              </div>

              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="text-sm font-black text-white tracking-tight">বন্ধু AI (Bondhu)</h3>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-black border border-emerald-400/30 flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>লাইভ গাইড</span>
                  </span>
                </div>
                <p className="text-[11px] text-zinc-300 font-medium leading-tight mt-0.5 flex items-center gap-1">
                  <span>খুঁজেদেখো সার্বক্ষণিক সহকারী</span>
                  <span className="text-zinc-500">•</span>
                  <span className="text-emerald-400 font-bold">অনলাইন</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              {/* Sound Toggle */}
              <button
                type="button"
                onClick={() => setIsSpeechEnabled((prev) => !prev)}
                title={isSpeechEnabled ? "শব্দ বন্ধ করুন" : "অডিও সক্রিয় করুন"}
                className={`p-2 rounded-xl transition-all cursor-pointer ${
                  isSpeechEnabled
                    ? "bg-emerald-500/30 text-emerald-300"
                    : "text-zinc-400 hover:text-white hover:bg-white/10"
                }`}
              >
                {isSpeechEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
              </button>

              {/* Reset Chat */}
              <button
                type="button"
                onClick={handleResetChat}
                title="নতুন আলাপ শুরু করুন"
                className="p-2 text-zinc-400 hover:text-white hover:bg-white/10 rounded-xl transition-all cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
              </button>

              {/* Close/Minimize */}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                title="মিনিমাইজ করুন"
                className="p-2 text-zinc-400 hover:text-white hover:bg-white/10 rounded-xl transition-all cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Quick Filter / Topic Slider */}
          <div className="px-3 py-2 bg-zinc-50/90 dark:bg-zinc-850/80 border-b border-zinc-200/80 dark:border-zinc-800 flex items-center gap-1.5 overflow-x-auto no-scrollbar shrink-0">
            <span className="text-[10px] font-black text-emerald-700 dark:text-emerald-400 uppercase tracking-wider shrink-0 pl-1 flex items-center gap-1">
              <Sparkles className="h-3 w-3" />
              <span>টপিক:</span>
            </span>
            {QUICK_PROMPTS.map((qp, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleSend(qp.query)}
                className="px-2.5 py-1 rounded-xl text-[11px] font-bold bg-white dark:bg-zinc-800 hover:bg-emerald-50 dark:hover:bg-emerald-950/60 text-zinc-700 dark:text-zinc-200 hover:text-emerald-700 dark:hover:text-emerald-300 border border-zinc-200 dark:border-zinc-700 transition-all shrink-0 cursor-pointer shadow-2xs hover:border-emerald-400"
              >
                {qp.label}
              </button>
            ))}
          </div>

          {/* Messages Scroll Area */}
          <div className="flex-1 p-3.5 sm:p-4 overflow-y-auto space-y-4">
            {messages.map((msg) => {
              const isUser = msg.sender === "user";
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? "items-end" : "items-start"} animate-in fade-in duration-200`}
                >
                  {/* Sender label for bot */}
                  {!isUser && (
                    <div className="flex items-center gap-1.5 mb-1 px-1 text-[11px] font-black text-emerald-700 dark:text-emerald-400">
                      <div className="h-4 w-4 rounded-full bg-emerald-600 text-white flex items-center justify-center">
                        <Bot className="h-2.5 w-2.5" />
                      </div>
                      <span>বন্ধু AI</span>
                    </div>
                  )}

                  <div
                    className={`max-w-[88%] rounded-2xl p-3.5 shadow-xs ${
                      isUser
                        ? "bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 text-white rounded-tr-xs shadow-md shadow-emerald-700/20 font-medium"
                        : "bg-zinc-50 dark:bg-zinc-800/90 text-zinc-900 dark:text-zinc-100 rounded-tl-xs border border-zinc-200/90 dark:border-zinc-700/80 shadow-sm"
                    }`}
                  >
                    {/* Message Body with Beautiful Typography */}
                    {isUser ? (
                      <p className="text-xs sm:text-[12.5px] leading-relaxed whitespace-pre-line font-medium">
                        {msg.text}
                      </p>
                    ) : (
                      renderFormattedMessage(msg.text)
                    )}

                    {/* Actionable Direct Links Styled as Cards */}
                    {msg.links && msg.links.length > 0 && (
                      <div className="mt-3.5 space-y-2 border-t border-zinc-200 dark:border-zinc-700/80 pt-2.5">
                        <span className="text-[10px] font-black uppercase text-emerald-800 dark:text-emerald-400 block tracking-wider flex items-center gap-1">
                          <span>🔗 সরাসরি লিঙ্ক ও ডিরেক্টরি:</span>
                        </span>
                        <div className="grid grid-cols-1 gap-1.5">
                          {msg.links.map((link, lIdx) => (
                            <Link
                              key={lIdx}
                              href={link.href}
                              target={link.isExternal ? "_blank" : undefined}
                              rel={link.isExternal ? "noopener noreferrer" : undefined}
                              onClick={() => {
                                if (window.innerWidth < 640 && !link.isExternal) {
                                  setIsOpen(false);
                                }
                              }}
                              className="inline-flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-white dark:bg-zinc-900/90 text-emerald-800 dark:text-emerald-300 font-bold text-xs border border-emerald-300/80 dark:border-emerald-800/80 hover:bg-emerald-50 dark:hover:bg-emerald-950/80 hover:border-emerald-400 transition-all group shadow-2xs"
                            >
                              <span className="flex items-center gap-1.5 truncate">
                                <span>{link.icon || "👉"}</span>
                                <span className="truncate">{link.label}</span>
                              </span>
                              <ChevronRight className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 group-hover:translate-x-0.5 transition-transform shrink-0" />
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Suggested Follow-ups */}
                    {msg.suggestions && msg.suggestions.length > 0 && (
                      <div className="mt-3 pt-2.5 border-t border-zinc-200/80 dark:border-zinc-700/60">
                        <span className="text-[10px] font-black text-zinc-500 dark:text-zinc-400 block mb-1">
                          💡 পরবর্তী প্রশ্ন:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {msg.suggestions.map((sug, sIdx) => (
                            <button
                              key={sIdx}
                              type="button"
                              onClick={() => handleSend(sug)}
                              className="px-2.5 py-1 rounded-xl bg-white dark:bg-zinc-700/80 text-[10.5px] font-bold text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-600 hover:bg-emerald-50 dark:hover:bg-emerald-900/60 hover:text-emerald-800 dark:hover:text-emerald-300 hover:border-emerald-400 transition-colors cursor-pointer shadow-2xs"
                            >
                              + {sug}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <span className="text-[9px] text-zinc-400 dark:text-zinc-500 mt-1 px-1 font-mono">
                    {msg.timestamp}
                  </span>
                </div>
              );
            })}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex items-center gap-2.5 text-zinc-500 dark:text-zinc-400 text-xs py-1.5 animate-in fade-in">
                <div className="h-7 w-7 rounded-full bg-emerald-500/15 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                  <Bot className="h-4 w-4 animate-bounce" />
                </div>
                <div className="flex items-center gap-1 font-semibold text-[11.5px]">
                  <span>বন্ধু লাইভ তথ্য অনুসন্ধান করছে</span>
                  <span className="flex gap-1 items-center">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping" />
                  </span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Footer Input Area */}
          <div className="p-3 bg-zinc-50 dark:bg-zinc-850 border-t border-zinc-200 dark:border-zinc-800 shrink-0">
            <div className="relative flex items-center gap-2">
              <input
                ref={inputRef}
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="বন্ধু AI-কে জিজ্ঞেস করুন... (যেমন: বাজার দর, স্বর্ণের রেট)"
                className="w-full pl-3.5 pr-11 py-2.5 text-xs bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500 text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 shadow-inner font-medium"
              />
              <button
                type="button"
                onClick={() => handleSend()}
                disabled={!inputText.trim()}
                className={`absolute right-1.5 p-2 rounded-xl text-white transition-all cursor-pointer ${
                  inputText.trim()
                    ? "bg-emerald-600 hover:bg-emerald-700 shadow-md shadow-emerald-600/30 active:scale-95"
                    : "bg-zinc-300 dark:bg-zinc-700 cursor-not-allowed opacity-50"
                }`}
                title="বার্তা পাঠান"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </div>
            <p className="text-[10px] text-center text-zinc-500 dark:text-zinc-400 mt-2 font-medium flex items-center justify-center gap-1">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400 inline" />
              <span>নির্ভরযোগ্য সরকারি ডাটাবেজ, লাইভ কাঁচাবাজার ও ট্রানজিট শিডিউল দ্বারা পরিচালিত।</span>
            </p>
          </div>
        </div>
      )}
    </>
  );
}
