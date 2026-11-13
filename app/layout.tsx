// app/layout.tsx
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageContext";
import { ThemeAndLayoutProvider } from "@/components/ThemeAndLayoutContext";
import { LayoutPreferencesModal } from "@/components/LayoutPreferencesModal";
import { CivicThemeProvider } from "@/components/CivicThemeContext";
import { AuthProvider } from "@/components/AuthContext";
import { LocationProvider } from "@/components/LocationContext";
import { SectionSettingsProvider } from "@/components/SectionSettingsContext";
import { Navbar } from "@/components/Navbar";
import { MobileNav } from "@/components/MobileNav";
import { Logo } from "@/components/Logo";
import { Footer } from "@/components/Footer";
import { PwaInstallPrompt } from "@/components/PwaInstallPrompt";
import { PwaRegister } from "@/components/PwaRegister";
import { Analytics } from "@vercel/analytics/next";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { BondhuChatbot } from "@/components/BondhuChatbot";
import MaintenanceWarningModal from "@/components/MaintenanceWarningModal";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://khujedekho.vercel.app"),
  title: {
    default: "KhujeDekho (খুঁজে দেখো) | বাংলাদেশের ১ নম্বর লাইভ বাস রুট, মেট্রো, ট্রেন, কাঁচাবাজার ও নাগরিক সেবা ডিরেক্টরি",
    template: "%s | KhujeDekho (খুঁজে দেখো)",
  },
  description:
    "KhujeDekho (খুঁজে দেখো) — সঠিক সময়ে সঠিক ঠিকানায়। ঢাকা সিটি ও আন্তঃজেলা বাস রুট ও লাইভ ভাড়া, মেট্রোরেল (MRT-6) সময়সূচী, বাংলাদেশ রেলওয়ে ট্রেনের টিকিট ও শিডিউল, সদরঘাট লঞ্চ ও কেবিন ভাড়া, ফেরিঘাট লাইভ কিউ, কারওয়ান বাজার কাঁচাবাজার দরদাম, সরকারি চাকরির সার্কুলার, বিশ্ববিদ্যালয় ভর্তি, টিসিবি ট্রাক সেল এবং জরুরি নাগরিক সেবার ১ নম্বর সুপার-অ্যাপ।",
  keywords: [
    "KhujeDekho",
    "খুঁজে দেখো",
    "khujedekho",
    "khuje dekho",
    "khujedekho vercel app",
    "kholaache",
    "সঠিক সময়ে সঠিক ঠিকানায়",
    "পাবলিক বিশ্ববিদ্যালয় ভর্তি ২০২৬",
    "বিশ্ববিদ্যালয় ভর্তি সার্কুলার ২০২৬",
    "জিএসটি গুচ্ছ ভর্তি ২০২৬",
    "মেডিকেল ভর্তি ২০২৬ dgme",
    "সরকারি চাকরির সার্কুলার ২০২৬",
    "আজকের সরকারি চাকরি নিয়োগ বিজ্ঞপ্তি",
    "বিসিএস প্রিলিমিনারি সার্কুলার",
    "প্রাইমারি শিক্ষক নিয়োগ বিজ্ঞপ্তি",
    "টিসিবি ট্রাক সেল আজকের লোকেশন",
    "টিসিবি ফ্যামিলি কার্ড পণ্যের দাম",
    "TCB truck sale location dhaka",
    "বাংলাদেশ পোস্ট কোড ডিরেক্টরি",
    "ঢাকা পোস্ট কোড তালিকা",
    "৬৪ জেলার থানা পোস্ট কোড",
    "ঢাকা বাস রুট",
    "ঢাকা লোকাল বাসের রুট ও স্টপেজ",
    "ঢাকা বাসের লাইভ ট্র্যাকিং",
    "ঢাকা বাসের সরকারি ভাড়া চার্ট",
    "শিক্ষার্থী হাফ পাস বাস ঢাকা",
    "ঢাকা চাকা বাস রুট ও ভাড়া",
    "গুলশান চাকা এসি বাস",
    "হাতিরঝিল চক্রাকার বাস কাউন্টার",
    "Dhaka bus route map live",
    "BRTA bus fare chart dhaka",
    "ঢাকা মেট্রোরেল সময়সূচী ও ভাড়া",
    "এমআরটি লাইন ৬ স্টেশন লিস্ট",
    "মেট্রোরেল পিক অফ-পিক সময়",
    "Dhaka metro rail MRT 6 schedule",
    "মেট্রোরেল টিকিট কাটার নিয়ম র‍্যাপিড পাস",
    "বাংলাদেশ রেলওয়ে ট্রেন শিডিউল ২০২৬",
    "Bangladesh railway train schedule live",
    "অনলাইন ট্রেন টিকিট সহজ",
    "ট্রেন ট্র্যাকিং লাইভ লোকেশন",
    "ঢাকা থেকে চট্টগ্রাম ট্রেন টিকিট",
    "সদরঘাট লঞ্চ সময়সূচী",
    "Sadarghat launch schedule live",
    "সেন্টমার্টিন লঞ্চ টিকিট ও ভাড়া ২০২৬",
    "সুন্দরবন ক্রুজ প্যাকেজ ও টিকিট",
    "মনপুরা লঞ্চ সময় ও কেবিন ভাড়া",
    "বিআইডব্লিউটিসি ফেরিঘাট লাইভ কিউ রাডার",
    "কারওয়ান বাজার ও শ্যামবাজার আজকের কাঁচাবাজার দরদাম",
    "আজকের বাজার দর ঢাকা",
    "আলু পেঁয়াজ ডিম ব্রয়লার মুরগি আজকের দাম",
    "আজকের স্বর্ণের দাম bajus",
    "স্বর্ণের দাম কত আজকে",
    "ডলার রেট বাংলাদেশ ব্যাংক ২০২৬",
    "প্রবাসী রেমিট্যান্স রেট আজকের",
    "জরুরি হাসপাতাল ঢাকা",
    "Emergency hospital helpline 999",
    "২৪ ঘণ্টা ফার্মেসি ঢাকা",
    "জরুরি অ্যাম্বুলেন্স সার্ভিস",
    "ব্লাড ব্যাংক ঢাকা রক্তদাতা",
    "লাইভ লোডশেডিং ঢাকা",
    "Dhaka live loadshedding schedule",
    "ডেসকো ডিপিডিসি বিদ্যুৎ বিভ্রাট",
    "ঢাকা ওয়াসা পানির বিল পেমেন্ট",
    "তিতাস গ্যাস প্রিপেইড কার্ড রিচার্জ",
    "পল্লী বিদ্যুৎ প্রিপেইড মিটার রিচার্জ ও বিল",
    "ঢাকার মার্কেট ছুটির তালিকা",
    "Dhaka market off day list",
    "আজ কি মার্কেট বন্ধ",
    "দোকান খোলার সময়",
    "ঢাকা এলিভেটেড এক্সপ্রেসওয়ে টোল",
    "পদ্মা সেতু টোল চার্ট ২০২৬",
    "বিআরটিএ ড্রাইভিং লাইসেন্স ফি ও নিয়ম",
    "অনলাইন জিডি করার নিয়ম পুলিশ",
    "পাসপোর্ট অফিস ই-পাসপোর্ট আবেদন নির্দেশিকা",
    "নামাজের সময়সূচি ২০২৬ ঢাকা",
    "আজকের নামাজের সময়",
    "বাংলা ক্যালেন্ডার ১৪৩১ ১৪৩২",
    "সরকারি ছুটির তালিকা ২০২৬",
  ],
  authors: [{ name: "KhujeDekho Team", url: "https://khujedekho.vercel.app" }],
  creator: "KhujeDekho",
  publisher: "KhujeDekho",
  applicationName: "KhujeDekho",
  category: "Civic Transit & Local Discovery",
  classification: "Public Transit, Utilities & Emergency Civic Services",
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/logo-icon.svg", type: "image/svg+xml" },
      { url: "/logo-app-icon.jpg", sizes: "512x512", type: "image/jpeg" },
      { url: "/favicon.ico" },
    ],
    apple: [
      { url: "/logo-app-icon.jpg", sizes: "180x180", type: "image/jpeg" },
      { url: "/logo-icon.svg" },
    ],
    shortcut: "/logo-icon.svg",
  },
  alternates: {
    canonical: "https://khujedekho.vercel.app",
    languages: {
      "bn-BD": "https://khujedekho.vercel.app",
      "en-US": "https://khujedekho.vercel.app",
    },
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "KhujeDekho",
  },
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "googlef72a5cfacf6143ad",
    yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION,
  },
  openGraph: {
    title: "KhujeDekho (খুঁজে দেখো) | সঠিক সময়ে সঠিক ঠিকানায়",
    description:
      "লাইভ বাস রুট, মেট্রো, ট্রেন, জরুরি হাসপাতাল ও মার্কেট ছুটির তালিকা — সঠিক সময়ে সঠিক ঠিকানায়।",
    url: "https://khujedekho.vercel.app",
    siteName: "KhujeDekho (খুঁজে দেখো)",
    locale: "bn_BD",
    alternateLocale: ["en_US"],
    type: "website",
    images: [
      {
        url: "/logo-app-icon.jpg",
        width: 1200,
        height: 1200,
        alt: "KhujeDekho - সঠিক সময়ে সঠিক ঠিকানায়",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "KhujeDekho (খুঁজে দেখো) | সঠিক সময়ে সঠিক ঠিকানায়",
    description:
      "লাইভ বাস রুট, মেট্রো, ট্রেন, জরুরি হাসপাতাল ও মার্কেট ছুটির তালিকা — সঠিক সময়ে সঠিক ঠিকানায়।",
    images: ["/logo-app-icon.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#059669" },
    { media: "(prefers-color-scheme: dark)", color: "#061510" },
  ],
};

const jsonLdWebSite = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://khujedekho.vercel.app/#website",
      "url": "https://khujedekho.vercel.app/",
      "name": "KhujeDekho",
      "alternateName": ["খুঁজে দেখো", "Khuje Dekho Bangladesh", "KhujeDekho BD", "khujedekho.vercel.app"],
      "description": "বাংলাদেশের ১ নম্বর সঠিক সময়ে সঠিক ঠিকানায় গণপরিবহন, জরুরি সেবা, পাইকারি বাজার ও নাগরিক ইউটিলিটি ডিরেক্টরি সুপার-অ্যাপ।",
      "inLanguage": ["bn-BD", "en-US"],
      "potentialAction": {
        "@type": "SearchAction",
        "target": {
          "@type": "EntryPoint",
          "urlTemplate": "https://khujedekho.vercel.app/search?q={search_term_string}"
        },
        "query-input": "required name=search_term_string"
      }
    },
    {
      "@type": "WebApplication",
      "@id": "https://khujedekho.vercel.app/#webapp",
      "name": "KhujeDekho - খুঁজে দেখো (সুপার অ্যাপ)",
      "url": "https://khujedekho.vercel.app/",
      "applicationCategory": "UtilitiesApplication",
      "operatingSystem": "All (Android, iOS, Windows, macOS, Linux)",
      "browserRequirements": "Requires JavaScript. Requires HTML5.",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "BDT"
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.9",
        "ratingCount": "2450",
        "bestRating": "5",
        "worstRating": "1"
      },
      "featureList": [
        "ঢাকা সিটি লোকাল বাস ও আন্তঃজেলা বাস রুট এবং বিআরটিএ সরকারি ও শিক্ষার্থী হাফ পাস ভাড়া চার্ট",
        "ঢাকা মেট্রোরেল (MRT Line-6) লাইভ ট্র্যাকার, স্টেশন কাউন্টডাউন ও ভাড়া ক্যালকুলেটর",
        "বাংলাদেশ রেলওয়ে আন্তঃনগর ট্রেন শিডিউল, টিকিট প্রাপ্যতা ও লাইভ ট্র্যাকিং",
        "সদরঘাট লঞ্চ শিডিউল, সেন্টমার্টিন শিপ, সুন্দরবন ক্রুজ ও বিআইডব্লিউটিসি ফেরিঘাট লাইভ কিউ",
        "কারওয়ান বাজার ও শ্যামবাজারের প্রতিদিনের তাজা পাইকারি ও খুচরা কাঁচাবাজার দরদাম",
        "চলমান সরকারি চাকরির সার্কুলার ও মন্ত্রণালয় নিয়োগ বিজ্ঞপ্তি",
        "সকল পাবলিক বিশ্ববিদ্যালয় ভর্তি বিজ্ঞপ্তি, জিএসটি গুচ্ছ ও মেডিকেল ভর্তি তথ্য",
        "টিসিবির ভর্তুকি মূল্যের ভ্রাম্যমাণ ট্রাকের আজকের পয়েন্ট ও পণ্য মূল্য তালিকা",
        "বাংলাদেশ ৬৪ জেলার পোস্ট কোড ও থানা ডিরেক্টরি",
        "জরুরি সরকারি ও বেসরকারি হাসপাতাল, আইসিইউ বেড এবং ২৪/৭ অ্যাম্বুলেন্স হটলাইন",
        "বাজুস স্বর্ণের দাম এবং রিয়েল-টাইম প্রবাসী রেমিট্যান্স ও বৈদেশিক মুদ্রা দর",
        "৫ ওয়াক্ত লাইভ নামাজের সময়সূচি, পরবর্তী ওয়াক্তের কাউন্টডাউন ও বঙ্গাব্দ দিনপঞ্জি"
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://khujedekho.vercel.app/#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "KhujeDekho (খুঁজে দেখো) ওয়েবসাইটে কী কী সেবা পাওয়া যায়?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "খুঁজে দেখো (KhujeDekho)-তে ঢাকা সিটি লোকাল বাস ও আন্তঃজেলা বাস রুট ও লাইভ ভাড়া ফাইন্ডার, মেট্রোরেল MRT-6 শিডিউল, ট্রেনের টিকিট ও লাইভ লোকেশন, সদরঘাট লঞ্চ ও ফেরিঘাট কিউ রাডার, কারওয়ান বাজার কাঁচাবাজার দরদাম, সরকারি চাকরির সার্কুলার, পাবলিক বিশ্ববিদ্যালয় ভর্তি, টিসিবি ট্রাক সেল, পোস্ট কোড ডিরেক্টরি এবং জরুরি হাসপাতালের তথ্য সম্পূর্ণ বিনামূল্যে রিয়েল-টাইমে পাওয়া যায়।"
          }
        },
        {
          "@type": "Question",
          "name": "ঢাকার লোকাল বাসের রুট এবং শিক্ষার্থীদের হাফ পাস নিয়ম কীভাবে জানব?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "খুঁজে দেখো'র /buses পেজে বাসের নাম অথবা যেকোনো স্টপেজ লিখে সার্চ করলেই সম্পূর্ণ রুট, স্টপেজ লিস্ট, বিআরটিএ কিলোমিটার প্রতি সরকারি ভাড়া এবং শিক্ষার্থী হাফ পাস ভাড়া স্বয়ংক্রিয়ভাবে হিসাব হয়ে দেখা যায়।"
          }
        },
        {
          "@type": "Question",
          "name": "ঢাকা মেট্রোরেলের সময়সূচী এবং ভাড়া কত?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "উত্তরা উত্তর থেকে মতিঝিল পর্যন্ত ১৬টি স্টেশনে সকাল ৭:১০ থেকে রাত ৯:৪০ পর্যন্ত মেট্রোরেল চলাচল করে। সর্বনিম্ন ভাড়া ২০ টাকা এবং সর্বোচ্চ ১০০ টাকা। র‍্যাপিড পাস বা এমআরটি পাসে স্বয়ংক্রিয়ভাবে ১০% ছাড় পাওয়া যায়।"
          }
        },
        {
          "@type": "Question",
          "name": "আজকের কারওয়ান বাজার ও শ্যামবাজারের কাঁচাবাজারের দরদাম কীভাবে দেখব?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "খুঁজে দেখো'র /bajaar পেজে প্রতিদিনের তাজা সবজি, পেঁয়াজ, আলু, চাল, ডাল, সয়াবিন তেল, ফার্মের ডিম ও ব্রয়লার মুরগির পাইকারি ও খুচরা লাইভ বাজার দর প্রতিদিন সকাল ৬টায় হালনাগাদ করা হয়।"
          }
        },
        {
          "@type": "Question",
          "name": "টিসিবি ন্যায্যমূল্যের ট্রাক সেল আজকের লোকেশন কীভাবে ট্র্যাক করব?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "খুঁজে দেখো'র /tcb-trucks পেজে ঢাকা উত্তর, ঢাকা দক্ষিণ ও সারা দেশের টিসিবি ভ্রাম্যমাণ ট্রাকের আজকের পয়েন্ট, সময় ও প্রতি পরিবারের পণ্য বরাদ্দের তালিকা পাওয়া যায়।"
          }
        },
        {
          "@type": "Question",
          "name": "সরকারি চাকরির সার্কুলার এবং পাবলিক বিশ্ববিদ্যালয় ভর্তির তথ্য কোথায় পাব?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "খুঁজে দেখো'র /gov-services পেজে বিসিএস, মন্ত্রণালয়, সরকারি ব্যাংক ও প্রাইমারি শিক্ষক নিয়োগের চলমান সার্কুলার এবং সকল পাবলিক বিশ্ববিদ্যালয়ের গুচ্ছ ও সাধারণ ভর্তি পরীক্ষার সময়সূচী নিয়মিত আপডেট করা হয়।"
          }
        }
      ]
    },
    {
      "@type": "ItemList",
      "@id": "https://khujedekho.vercel.app/#sitenavigation",
      "name": "KhujeDekho মূল নাগরিক ট্রানজিট ও সেবা নেভিগেশন",
      "itemListElement": [
        {
          "@type": "SiteNavigationElement",
          "position": 1,
          "name": "ঢাকা লোকাল ও আন্তঃজেলা বাস রুট",
          "url": "https://khujedekho.vercel.app/buses"
        },
        {
          "@type": "SiteNavigationElement",
          "position": 2,
          "name": "ঢাকা মেট্রোরেল লাইভ ট্র্যাকার",
          "url": "https://khujedekho.vercel.app/metro"
        },
        {
          "@type": "SiteNavigationElement",
          "position": 3,
          "name": "বাংলাদেশ রেলওয়ে ট্রেন শিডিউল",
          "url": "https://khujedekho.vercel.app/trains"
        },
        {
          "@type": "SiteNavigationElement",
          "position": 4,
          "name": "লঞ্চ শিডিউল ও ফেরিঘাট লাইভ কিউ",
          "url": "https://khujedekho.vercel.app/launches"
        },
        {
          "@type": "SiteNavigationElement",
          "position": 5,
          "name": "কারওয়ান বাজার লাইভ কাঁচাবাজার দরদাম",
          "url": "https://khujedekho.vercel.app/bajaar"
        },
        {
          "@type": "SiteNavigationElement",
          "position": 6,
          "name": "টিসিবি ট্রাক সেল আজকের লোকেশন",
          "url": "https://khujedekho.vercel.app/tcb-trucks"
        },
        {
          "@type": "SiteNavigationElement",
          "position": 7,
          "name": "সরকারি চাকরি ও বিশ্ববিদ্যালয় ভর্তি",
          "url": "https://khujedekho.vercel.app/gov-services"
        },
        {
          "@type": "SiteNavigationElement",
          "position": 8,
          "name": "বাংলাদেশ ৬৪ জেলার পোস্ট কোড",
          "url": "https://khujedekho.vercel.app/post-codes"
        },
        {
          "@type": "SiteNavigationElement",
          "position": 9,
          "name": "জরুরি হাসপাতাল ও অ্যাম্বুলেন্স",
          "url": "https://khujedekho.vercel.app/hospitals"
        }
      ]
    },
    {
      "@type": "Organization",
      "@id": "https://khujedekho.vercel.app/#organization",
      "name": "KhujeDekho",
      "alternateName": "খুঁজে দেখো",
      "url": "https://khujedekho.vercel.app/",
      "logo": "https://khujedekho.vercel.app/logo-app-icon.jpg",
      "image": "https://khujedekho.vercel.app/logo-app-icon.jpg",
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+880-999",
        "contactType": "Emergency Civic & Support Helpline",
        "areaServed": "BD",
        "availableLanguage": ["Bengali", "English"],
      },
    },
    {
      "@type": "LocalBusiness",
      "@id": "https://khujedekho.vercel.app/#localbusiness",
      "name": "KhujeDekho (খুঁজে দেখো) - বাংলাদেশ লাইভ ট্রানজিট ও নাগরিক ডিরেক্টরি",
      "url": "https://khujedekho.vercel.app/",
      "telephone": "+880-999",
      "priceRange": "Free",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Dhaka",
        "addressCountry": "BD"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 23.8103,
        "longitude": 90.4125
      },
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday"
          ],
          "opens": "00:00",
          "closes": "23:59"
        }
      ]
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn" suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable} h-full antialiased overflow-x-hidden w-full`}>
      <head>
        <meta name="google-site-verification" content="googlef72a5cfacf6143ad" />
        <meta name="geo.region" content="BD" />
        <meta name="geo.placename" content="Dhaka, Bangladesh" />
        <meta name="geo.position" content="23.8103;90.4125" />
        <meta name="ICBM" content="23.8103, 90.4125" />
        <meta name="revisit-after" content="1 days" />
        <meta name="rating" content="general" />
        <meta name="target" content="all" />
        <meta name="audience" content="all" />
        <meta name="coverage" content="Bangladesh" />
        <meta name="distribution" content="Global" />
        <meta name="HandheldFriendly" content="True" />
        <meta name="MobileOptimized" content="320" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://khujedekho.vercel.app" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/logo-icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/logo-app-icon.jpg" />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("kholaache_theme");var isDark=t==="dark"||(!t&&window.matchMedia("(prefers-color-scheme: dark)").matches);var r=document.documentElement;if(isDark){r.classList.add("dark");r.classList.remove("light");}else{r.classList.remove("dark");r.classList.add("light");}}catch(e){}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdWebSite) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-zinc-50/50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100 overflow-x-hidden w-full max-w-full">
        <GoogleAnalytics />
        <PwaRegister />
        <ThemeAndLayoutProvider>
        <LanguageProvider>
          <CivicThemeProvider>
          <AuthProvider>
            <LocationProvider>
              <SectionSettingsProvider>
              <PwaInstallPrompt />
              <Navbar />
              <LayoutPreferencesModal />
              <main className="flex-1 pb-20 md:pb-12">{children}</main>
              <MaintenanceWarningModal />
              <BondhuChatbot />
              <MobileNav />
                            <Analytics />
            </SectionSettingsProvider>
            </LocationProvider>

            <Footer />
          </AuthProvider>
          </CivicThemeProvider>
        </LanguageProvider>
        </ThemeAndLayoutProvider>
      </body>
    </html>
  );
}
