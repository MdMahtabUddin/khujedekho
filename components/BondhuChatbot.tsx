"use client";

// components/BondhuChatbot.tsx - Intelligent Civic & Platform Assistant "Bondhu" (বন্ধু)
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
  { label: "💼 সরকারি চাকরি", query: "সরকারি চাকরির সার্কুলার ও পরীক্ষার তারিখ" },
  { label: "🛒 আজকের বাজার দর", query: "আজকের কাঁচাবাজার দরদাম" },
  { label: "🚇 মেট্রোরেল শিডিউল", query: "মেট্রোরেল সময়সূচী ও ভাড়া" },
  { label: "🏢 মার্কেট ছুটি", query: "আজকের মার্কেট ছুটির তালিকা" },
  { label: "🛂 ই-পাসপোর্ট ফি", query: "ই-পাসপোর্ট ফি কত?" },
  { label: "🥇 ডলার ও স্বর্ণ", query: "আজকের স্বর্ণের দাম ও ডলারের রেট" },
  { label: "🎟️ প্রাইজবন্ড ড্র", query: "প্রাইজবন্ড ড্র রেজাল্ট ও চেকার" },
  { label: "🏥 জরুরি হাসপাতাল", query: "জরুরি হাসপাতাল ও আইসিইউ হেল্পলাইন" },
  { label: "🚓 অনলাইন জিডি", query: "মোবাইল হারালে অনলাইন জিডি করার নিয়ম" },
  { label: "🚗 ড্রাইভিং লাইসেন্স", query: "বিআরটিএ ড্রাইভিং লাইসেন্স ফি" },
];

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
      text: "আসসালামু আলাইকুম / নমস্কার! আমি **বন্ধু (Bondhu)** — খুঁজে দেখো প্ল্যাটফর্মে আপনার সার্বক্ষণিক ডিজিটাল সহযোগী ও স্মার্ট গাইড।\n\nআপনি কী খুঁজছেন? নিচে ট্যাপ করুন অথবা আমাকে যেকোনো কিছু লিখে জিজ্ঞেস করুন!",
      links: [
        { label: "🏛️ সরকারি চাকরি ও নাগরিক সেবা", href: "/gov-services" },
        { label: "🛒 লাইভ কাঁচাবাজার দরদাম", href: "/bajaar" },
        { label: "🚇 মেট্রোরেল সময়সূচী ও ভাড়া", href: "/metro" },
      ],
      suggestions: [
        "আজকের নতুন সার্কুলার কী?",
        "আজ কোন কোন মার্কেট বন্ধ?",
        "পাসপোর্ট করতে কত টাকা লাগে?",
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
    }, 12000);
    return () => clearTimeout(timer);
  }, []);

  const handleSpeak = (text: string) => {
    if (!isSpeechEnabled || typeof window === "undefined" || !("speechSynthesis" in window)) {
      return;
    }
    try {
      window.speechSynthesis.cancel();
      // Remove markdown bold asterisks
      const plainText = text.replace(/\*\*/g, "");
      const utterance = new SpeechSynthesisUtterance(plainText);
      utterance.lang = "bn-BD";
      utterance.rate = 1.0;
      window.speechSynthesis.speak(utterance);
    } catch {
      // SpeechSynthesis may fail silently on unsupported platforms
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

    // Simulate natural AI thinking delay (350-600ms)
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
    }, 450);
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
        text: "আলাপ রিসেট করা হয়েছে! আমি **বন্ধু** — খুঁজে দেখো-র যেকোনো পেজ, সেবা, ট্রেনের শিডিউল, বাজার দর বা তথ্য জানতে আমাকে প্রশ্ন করুন।",
        links: [
          { label: "সরকারি চাকরি ও নাগরিক পোর্টাল", href: "/gov-services" },
          { label: "আজকের কাঁচাবাজার দরদাম", href: "/bajaar" },
        ],
        suggestions: ["আজকের বাজার দর", "পাসপোর্ট ফি কত?", "মেট্রোরেল সময়সূচী"],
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
          <div className="hidden sm:flex items-center gap-2 mb-2 p-3 bg-white dark:bg-zinc-900 border border-emerald-500/40 rounded-2xl shadow-xl shadow-emerald-500/10 text-xs font-bold text-zinc-800 dark:text-zinc-200 animate-in fade-in slide-in-from-bottom-2 duration-300 max-w-xs">
            <span className="flex h-2 w-2 relative shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span>👋 হাই! আমি <b>বন্ধু</b>। প্ল্যাটফর্মের যেকোনো সেবা বা তথ্য জানতে ট্যাপ করুন!</span>
            <button
              onClick={() => setShowWelcomeBubble(false)}
              className="ml-1 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 p-0.5"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        {/* Trigger Button */}
        <button
          onClick={() => setIsOpen((prev) => !prev)}
          className={`group relative flex items-center gap-2.5 px-4 py-3 rounded-full shadow-2xl transition-all duration-300 cursor-pointer active:scale-95 ${
            isOpen
              ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 ring-4 ring-zinc-500/20"
              : "bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 text-white ring-4 ring-emerald-500/25 hover:shadow-emerald-600/30 hover:scale-105"
          }`}
          aria-label={isOpen ? "বন্ধু চ্যাটবট বন্ধ করুন" : "বন্ধু চ্যাটবট খুলুন"}
        >
          {isOpen ? (
            <>
              <X className="h-5 w-5" />
              <span className="text-xs font-black">বন্ধ করুন</span>
            </>
          ) : (
            <>
              <div className="relative">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20 backdrop-blur-xs">
                  <Bot className="h-4 w-4 text-white" />
                </div>
                <span className="absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-300 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-400 ring-2 ring-emerald-600" />
                </span>
              </div>
              <div className="flex flex-col text-left">
                <span className="text-xs font-black tracking-wide leading-tight flex items-center gap-1">
                  <span>বন্ধু</span>
                  <Sparkles className="h-3 w-3 text-amber-300" />
                </span>
                <span className="text-[10px] text-emerald-100 font-medium leading-none">
                  স্মার্ট অ্যাসিস্ট্যান্ট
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
        <div className="fixed bottom-36 md:bottom-22 right-3 sm:right-6 z-50 w-[calc(100vw-24px)] sm:w-[420px] max-h-[75vh] sm:max-h-[620px] h-[580px] bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-200 backdrop-blur-md">
          {/* Header */}
          <div className="p-4 bg-gradient-to-r from-emerald-950 via-zinc-900 to-teal-950 text-white flex items-center justify-between border-b border-white/10 shrink-0">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center text-white shadow-md">
                  <Bot className="h-6 w-6" />
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-400 border-2 border-zinc-900" />
                </span>
              </div>

              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="text-sm font-black text-white tracking-tight">বন্ধু (Bondhu)</h3>
                  <span className="px-1.5 py-0.2 rounded-md bg-emerald-500/20 text-emerald-300 text-[10px] font-black border border-emerald-400/30">
                    AI গাইড
                  </span>
                </div>
                <p className="text-[11px] text-zinc-300 font-medium leading-tight">
                  খুঁজে দেখো সার্বক্ষণিক ডিজিটাল সহকারী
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
          <div className="px-3 py-2 bg-zinc-50 dark:bg-zinc-850/80 border-b border-zinc-200/80 dark:border-zinc-800 flex items-center gap-1.5 overflow-x-auto no-scrollbar shrink-0">
            <span className="text-[10px] font-black text-zinc-400 dark:text-zinc-500 uppercase shrink-0 pl-1">
              পরামর্শ:
            </span>
            {QUICK_PROMPTS.map((qp, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleSend(qp.query)}
                className="px-2.5 py-1 rounded-xl text-[11px] font-bold bg-white dark:bg-zinc-800 hover:bg-emerald-50 dark:hover:bg-emerald-950/60 text-zinc-700 dark:text-zinc-200 hover:text-emerald-700 dark:hover:text-emerald-300 border border-zinc-200 dark:border-zinc-700 transition-all shrink-0 cursor-pointer shadow-2xs"
              >
                {qp.label}
              </button>
            ))}
          </div>

          {/* Messages Scroll Area */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4">
            {messages.map((msg) => {
              const isUser = msg.sender === "user";
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? "items-end" : "items-start"} animate-in fade-in duration-200`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl p-3.5 text-xs leading-relaxed ${
                      isUser
                        ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-tr-none shadow-md"
                        : "bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 rounded-tl-none border border-zinc-200/80 dark:border-zinc-700/80 shadow-2xs"
                    }`}
                  >
                    {/* Message Body */}
                    <p className="whitespace-pre-line font-medium">{msg.text}</p>

                    {/* Actionable Direct Links */}
                    {msg.links && msg.links.length > 0 && (
                      <div className="mt-3 space-y-1.5 border-t border-zinc-200/80 dark:border-zinc-700/80 pt-2.5">
                        <span className="text-[10px] font-black uppercase text-zinc-500 dark:text-zinc-400 block tracking-wider">
                          🔗 সরাসরি লিংক ও ডিরেক্টরি:
                        </span>
                        <div className="flex flex-col gap-1.5">
                          {msg.links.map((link, lIdx) => (
                            <Link
                              key={lIdx}
                              href={link.href}
                              target={link.isExternal ? "_blank" : undefined}
                              rel={link.isExternal ? "noopener noreferrer" : undefined}
                              onClick={() => {
                                // Close window on mobile navigation to improve UX
                                if (window.innerWidth < 640 && !link.isExternal) {
                                  setIsOpen(false);
                                }
                              }}
                              className="inline-flex items-center justify-between gap-2 px-3 py-1.5 rounded-xl bg-white dark:bg-zinc-900 text-emerald-700 dark:text-emerald-400 font-bold border border-emerald-300/80 dark:border-emerald-800/80 hover:bg-emerald-50 dark:hover:bg-emerald-950 transition-all group"
                            >
                              <span className="flex items-center gap-1.5 truncate">
                                <span>{link.icon || "👉"}</span>
                                <span className="truncate">{link.label}</span>
                              </span>
                              <ChevronRight className="h-3 w-3 text-emerald-600 dark:text-emerald-400 group-hover:translate-x-0.5 transition-transform shrink-0" />
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Suggested Follow-ups */}
                    {msg.suggestions && msg.suggestions.length > 0 && (
                      <div className="mt-2.5 pt-2 border-t border-zinc-200/60 dark:border-zinc-700/60 flex flex-wrap gap-1">
                        {msg.suggestions.map((sug, sIdx) => (
                          <button
                            key={sIdx}
                            type="button"
                            onClick={() => handleSend(sug)}
                            className="px-2 py-0.5 rounded-lg bg-zinc-200/70 dark:bg-zinc-700 text-[10px] font-semibold text-zinc-700 dark:text-zinc-200 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 hover:text-emerald-800 dark:hover:text-emerald-300 transition-colors cursor-pointer"
                          >
                            + {sug}
                          </button>
                        ))}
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
              <div className="flex items-center gap-2 text-zinc-400 dark:text-zinc-500 text-xs py-1">
                <div className="h-6 w-6 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                  <Bot className="h-3.5 w-3.5 animate-spin" />
                </div>
                <span className="animate-pulse font-medium">বন্ধু তথ্য খুঁজছে...</span>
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
                placeholder="বন্ধু-কে জিজ্ঞেস করুন... (যেমন: ট্রেনের টিকিট, বাজার দর)"
                className="w-full pl-3.5 pr-10 py-2.5 text-xs bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500 text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 shadow-inner"
              />
              <button
                type="button"
                onClick={() => handleSend()}
                disabled={!inputText.trim()}
                className={`absolute right-1.5 p-2 rounded-xl text-white transition-all cursor-pointer ${
                  inputText.trim()
                    ? "bg-emerald-600 hover:bg-emerald-700 shadow-sm active:scale-95"
                    : "bg-zinc-300 dark:bg-zinc-700 cursor-not-allowed opacity-50"
                }`}
                title="বার্তা পাঠান"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </div>
            <p className="text-[10px] text-center text-zinc-400 dark:text-zinc-500 mt-1.5 font-medium">
              💡 বন্ধু খুঁজে দেখো প্ল্যাটফর্মের সকল সরকারি সেবা, শিডিউল ও জরুরি ডিরেক্টরি নির্ভুলভাবে গাইড করে।
            </p>
          </div>
        </div>
      )}
    </>
  );
}
export default BondhuChatbot;
