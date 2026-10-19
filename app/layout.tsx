// app/layout.tsx
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageContext";
import { AuthProvider } from "@/components/AuthContext";
import { LocationProvider } from "@/components/LocationContext";
import { Navbar } from "@/components/Navbar";
import { MobileNav } from "@/components/MobileNav";
import { Logo } from "@/components/Logo";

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
    default: "KhujeDekho (খুঁজে দেখো) | সঠিক সময়ে সঠিক ঠিকানায় - বাংলাদেশ লাইভ ট্রানজিট ও নাগরিক ডিরেক্টরি",
    template: "%s | KhujeDekho (খুঁজে দেখো)",
  },
  description:
    "বাংলাদেশের সব বাস রুট ও লাইভ ট্র্যাকিং, ট্রেনের সময়সূচি ও টিকিট, সদরঘাট লঞ্চ, ঢাকা লাইভ লোডশেডিং ও বিদ্যুৎ বিভ্রাট, টিসিবি ট্রাক সেল আজকের লোকেশন, মেট্রোরেল সময়সূচী, জরুরি হাসপাতাল ও ২৪ ঘণ্টা ফার্মেসির রিয়েল-টাইম তথ্য। সঠিক সময়ে সঠিক ঠিকানায়।",
  keywords: [
    "KhujeDekho",
    "খুঁজে দেখো",
    "সঠিক সময়ে সঠিক ঠিকানায়",
    "Dhaka bus route",
    "ঢাকা বাস রুট",
    "ঢাকা বাসের লাইভ ট্র্যাকিং",
    "Dhaka bus live tracking",
    "স্টুডেন্ট হাফ পাস বাস",
    "BRTA bus fare chart",
    "বাংলাদেশ রেলওয়ে ট্রেন শিডিউল",
    "Bangladesh railway train schedule",
    "অনলাইন ট্রেন টিকিট",
    "সদরঘাট লঞ্চ সময়সূচী",
    "Sadarghat launch schedule",
    "ফেরিঘাট লাইভ কিউ",
    "লাইভ লোডশেডিং ঢাকা",
    "Dhaka live loadshedding schedule",
    "ডিপিডিসি ডেসকো বিদ্যুৎ বিভ্রাট",
    "টিসিবি ট্রাক সেল আজকের লোকেশন",
    "TCB truck sale location today",
    "ঢাকা মেট্রোরেল সময়সূচী ও ভাড়া",
    "Dhaka metro rail MRT 6 schedule",
    "জরুরি হাসপাতাল ঢাকা",
    "Emergency hospital helpline 999",
    "২৪ ঘণ্টা ফার্মেসি",
    "24/7 Pharmacy Dhaka",
    "জরুরি অ্যাম্বুলেন্স সার্ভিস",
    "ব্লাড ব্যাংক ঢাকা",
    "আজকের কাঁচাবাজার দরদাম",
    "ঢাকার মার্কেট ছুটির তালিকা",
    "Dhaka market off day",
    "ঢাকা এলিভেটেড এক্সপ্রেসওয়ে টোল",
    "পদ্মা সেতু টোল প্লাজা",
    "দোকান খোলার সময়",
    "সরকারি চাকরির সার্কুলার ২০২৬",
    "govt job circular bd today",
    "SSC HSC রেজাল্ট লাইভ আপডেট ২০২৬",
    "ইপিআই টিকাদান কেন্দ্র ও সময়সূচি",
    "আয়কর রিটার্ন দাখিল নির্দেশিকা",
    "ই-টিন অনলাইন সার্টিফিকেট",
    "পল্লী বিদ্যুৎ প্রিপেইড মিটার রিচার্জ ও বিল",
    "ঢাকা ওয়াসা পানির বিল পেমেন্ট",
    "তিতাস গ্যাস বিল বিকাশ পেমেন্ট",
    "শেয়ার বাজার লাইভ ইনডেক্স DSE CSE",
    "ঢাকা থেকে কক্সবাজার বাস শিডিউল ও টিকিট",
    "ঢাকা থেকে চট্টগ্রাম ট্রেন টিকিট",
    "মেট্রোরেল সিঙ্গেল জার্নি টিকিট ও রুট",
    "পদ্মা সেতু টোল চার্ট ২০২৬",
    "খুঁজে দেখো বাংলাদেশ সুপার অ্যাপ",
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
      "যাওয়ার আগে দেখে নিন — বাংলাদেশের সব বাস রুট, ট্রেন, লঞ্চ, লাইভ লোডশেডিং, টিসিবি ট্রাক ও জরুরি সেবার সঠিক সময় ও লাইভ স্ট্যাটাস।",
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
      "যাওয়ার আগে দেখে নিন — বাংলাদেশের বাস রুট, ট্রেন, লঞ্চ, লোডশেডিং ও জরুরি হাসপাতালের লাইভ তথ্য।",
    images: ["/logo-app-icon.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#059669",
};

const jsonLdWebSite = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://khujedekho.vercel.app/#website",
      "url": "https://khujedekho.vercel.app",
      "name": "KhujeDekho",
      "alternateName": ["খুঁজে দেখো", "Khuje Dekho Bangladesh"],
      "description": "বাংলাদেশের সঠিক সময়ে সঠিক ঠিকানায় নাগরিক ও ট্রানজিট সুপার-অ্যাপ",
      "inLanguage": ["bn-BD", "en-US"],
      "potentialAction": {
        "@type": "SearchAction",
        "target": {
          "@type": "EntryPoint",
          "urlTemplate": "https://khujedekho.vercel.app/search?q={search_term_string}",
        },
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "Organization",
      "@id": "https://khujedekho.vercel.app/#organization",
      "name": "KhujeDekho",
      "alternateName": "খুঁজে দেখো",
      "url": "https://khujedekho.vercel.app",
      "logo": "https://khujedekho.vercel.app/logo-app-icon.jpg",
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+880-999",
        "contactType": "Emergency Civic & Support Service",
        "areaServed": "BD",
        "availableLanguage": ["Bengali", "English"],
      },
    },
    {
      "@type": "WebApplication",
      "@id": "https://khujedekho.vercel.app/#webapp",
      "name": "KhujeDekho (খুঁজে দেখো)",
      "applicationCategory": "TravelApplication, CivicApplication, UtilityApplication",
      "operatingSystem": "All (Web, Android, iOS)",
      "browserRequirements": "Requires JavaScript. Requires HTML5.",
      "url": "https://khujedekho.vercel.app",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "BDT",
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.9",
        "reviewCount": "1840",
        "bestRating": "5",
        "worstRating": "1",
      },
      "featureList": [
        "বাংলাদেশ বাস রুট ও লাইভ ট্র্যাকিং",
        "বাংলাদেশ রেলওয়ে ট্রেনের সময়সূচি ও অফিশিয়াল টিকিট",
        "সদরঘাট লঞ্চ ও ফেরি লাইভ কিউ",
        "ঢাকা ডিপিডিসি ডেসকো লাইভ লোডশেডিং ট্র্যাকার",
        "ঢাকা ওয়াসা ও তিতাস গ্যাস ইমার্জেন্সি",
        "টিসিবি ট্রাক সেল আজকের স্পট লোকেশন ও মূল্য",
        "ঢাকা মেট্রোরেল MRT 6 শিডিউল ও ভাড়া",
        "সরকারি চাকরি সার্কুলার ও আবেদন ডেডলাইন",
        "এসএসসি ও এইচএসসি ফলাফল ও পরীক্ষার রুটিন",
        "জরুরি সরকারি স্বাস্থ্য ও টিকাদান কেন্দ্র",
        "আয়কর রিটার্ন দাখিল ও ইউটিলিটি বিল পরিশোধ",
        "পদ্মা সেতু ও এক্সপ্রেসওয়ে লাইভ টোল কিউ",
      ],
    },
    {
      "@type": "ItemList",
      "@id": "https://khujedekho.vercel.app/#sitenavigation",
      "name": "KhujeDekho Core Services Navigation",
      "itemListElement": [
        {
          "@type": "SiteNavigationElement",
          "position": 1,
          "name": "বাস লাইভ ট্র্যাকিং ও এক্সপ্রেস শিডিউল",
          "url": "https://khujedekho.vercel.app/buses",
        },
        {
          "@type": "SiteNavigationElement",
          "position": 2,
          "name": "বাংলাদেশ রেলওয়ে ট্রেন শিডিউল ও টিকিট",
          "url": "https://khujedekho.vercel.app/trains",
        },
        {
          "@type": "SiteNavigationElement",
          "position": 3,
          "name": "সদরঘাট লঞ্চ ও ফেরি ট্র্যাকার",
          "url": "https://khujedekho.vercel.app/launches",
        },
        {
          "@type": "SiteNavigationElement",
          "position": 4,
          "name": "লাইভ লোডশেডিং ট্র্যাকার",
          "url": "https://khujedekho.vercel.app/electricity",
        },
        {
          "@type": "SiteNavigationElement",
          "position": 5,
          "name": "ঢাকা ওয়াসা পানি ও তিতাস গ্যাস",
          "url": "https://khujedekho.vercel.app/gas-water",
        },
        {
          "@type": "SiteNavigationElement",
          "position": 6,
          "name": "টিসিবি ট্রাক সেল লোকেশন ও মূল্য",
          "url": "https://khujedekho.vercel.app/tcb-trucks",
        },
        {
          "@type": "SiteNavigationElement",
          "position": 7,
          "name": "ঢাকা মেট্রোরেল MRT-6 শিডিউল ও ভাড়া",
          "url": "https://khujedekho.vercel.app/metro",
        },
        {
          "@type": "SiteNavigationElement",
          "position": 8,
          "name": "সেন্ট্রাল লাইভ ট্রানজিট রাডার",
          "url": "https://khujedekho.vercel.app/live-tracking",
        },
        {
          "@type": "SiteNavigationElement",
          "position": 9,
          "name": "জরুরি হাসপাতাল ও ২৪ ঘণ্টা ফার্মেসি",
          "url": "https://khujedekho.vercel.app/hospitals",
        },
        {
          "@type": "SiteNavigationElement",
          "position": 10,
          "name": "আজকের কাঁচাবাজার দরদাম",
          "url": "https://khujedekho.vercel.app/bajaar",
        },
        {
          "@type": "SiteNavigationElement",
          "position": 11,
          "name": "সরকারি চাকরি, শিক্ষা ও নাগরিক নির্দেশিকা",
          "url": "https://khujedekho.vercel.app/gov-services",
        },
        {
          "@type": "SiteNavigationElement",
          "position": 12,
          "name": "পদ্মা সেতু ও এক্সপ্রেসওয়ে লাইভ টোল প্লাজা",
          "url": "https://khujedekho.vercel.app/tolls",
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased overflow-x-hidden w-full`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdWebSite) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-zinc-50/50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100 overflow-x-hidden w-full max-w-full">
        <LanguageProvider>
          <AuthProvider>
            <LocationProvider>
              <Navbar />
              <main className="flex-1 pb-20 md:pb-12">{children}</main>
              <MobileNav />
            </LocationProvider>

            {/* Desktop Elevated Directory Footer */}
            <footer className="hidden md:block border-t border-zinc-200/80 bg-white py-12 dark:border-zinc-800 dark:bg-zinc-950">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
                  {/* Col 1: Brand & Identity */}
                  <div className="space-y-3">
                    <Logo size="lg" />
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                      বাংলাদেশের মানুষের সময় বাঁচাতে গণপরিবহন, জরুরি সেবা, ইউটিলিটি ও স্থানীয় প্রতিষ্ঠানের রিয়েল-টাইম তথ্য এক ক্লিকেই।
                    </p>
                    <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                      “সঠিক সময়ে সঠিক ঠিকানায় — যাওয়ার আগে দেখে নিন।”
                    </p>
                    <div className="pt-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200/80 px-2.5 py-1 text-[11px] font-bold text-emerald-800 dark:bg-emerald-950/40 dark:border-emerald-800 dark:text-emerald-300">
                        <span>🇧🇩</span>
                        <span>৮টি বিভাগ • ৬৪ জেলা কভারেজ</span>
                      </span>
                    </div>
                  </div>

                  {/* Col 2: 8 Divisions */}
                  <div>
                    <h4 className="text-xs font-black uppercase text-zinc-900 dark:text-zinc-100 tracking-wider">
                      ৮টি বিভাগীয় শহর
                    </h4>
                    <ul className="mt-3 space-y-1.5 text-xs text-zinc-600 dark:text-zinc-400">
                      <li><a href="/search?district=dist-dhaka" className="hover:text-emerald-600 dark:hover:text-emerald-400">ঢাকা (Dhaka)</a></li>
                      <li><a href="/search?district=dist-chattogram" className="hover:text-emerald-600 dark:hover:text-emerald-400">চট্টগ্রাম (Chattogram)</a></li>
                      <li><a href="/search?district=dist-rajshahi" className="hover:text-emerald-600 dark:hover:text-emerald-400">রাজশাহী (Rajshahi)</a></li>
                      <li><a href="/search?district=dist-khulna" className="hover:text-emerald-600 dark:hover:text-emerald-400">খুলনা (Khulna)</a></li>
                      <li><a href="/search?district=dist-barishal" className="hover:text-emerald-600 dark:hover:text-emerald-400">বরিশাল (Barishal)</a></li>
                      <li><a href="/search?district=dist-sylhet" className="hover:text-emerald-600 dark:hover:text-emerald-400">সিলেট (Sylhet)</a></li>
                      <li><a href="/search?district=dist-rangpur" className="hover:text-emerald-600 dark:hover:text-emerald-400">রংপুর (Rangpur)</a></li>
                      <li><a href="/search?district=dist-mymensingh" className="hover:text-emerald-600 dark:hover:text-emerald-400">ময়মনসিংহ (Mymensingh)</a></li>
                    </ul>
                  </div>

                  {/* Col 3: Transit & Commute */}
                  <div>
                    <h4 className="text-xs font-black uppercase text-sky-700 dark:text-sky-400 tracking-wider">
                      যাতায়াত ও ট্রানজিট
                    </h4>
                    <ul className="mt-3 space-y-1.5 text-xs text-zinc-600 dark:text-zinc-400">
                      <li><a href="/metro" className="hover:text-sky-600 dark:hover:text-sky-400">🚇 মেট্রোরেল MRT-6 গাইড</a></li>
                      <li><a href="/buses" className="hover:text-sky-600 dark:hover:text-sky-400">🚌 বাস ও রুট হাব</a></li>
                      <li><a href="/trains" className="hover:text-sky-600 dark:hover:text-sky-400">🚆 বাংলাদেশ রেলওয়ে ট্র্যাকার</a></li>
                      <li><a href="/flights" className="hover:text-sky-600 dark:hover:text-sky-400">✈️ ফ্লাইট শিডিউল ও FIDS</a></li>
                      <li><a href="/airports" className="hover:text-sky-600 dark:hover:text-sky-400">🛫 ১৪টি বিমানবন্দর গাইড</a></li>
                      <li><a href="/launches" className="hover:text-sky-600 dark:hover:text-sky-400">🚢 সদরঘাট লঞ্চ ও কেবিন</a></li>
                      <li><a href="/buses?tab=tolls" className="hover:text-sky-600 dark:hover:text-sky-400">🌉 সেতু ও এক্সপ্রেসওয়ে টোল</a></li>
                    </ul>
                  </div>

                  {/* Col 4: Emergency & Health */}
                  <div>
                    <h4 className="text-xs font-black uppercase text-rose-700 dark:text-rose-400 tracking-wider">
                      জরুরি ও স্বাস্থ্যসেবা
                    </h4>
                    <ul className="mt-3 space-y-1.5 text-xs text-zinc-600 dark:text-zinc-400">
                      <li><a href="/hospitals" className="hover:text-rose-600 dark:hover:text-rose-400">🏥 সরকারি বিশেষায়িত হাসপাতাল</a></li>
                      <li><a href="/blood" className="hover:text-rose-600 dark:hover:text-rose-400">🩸 রক্তদাতা ও আইসিইউ ফাইন্ডার</a></li>
                      <li><a href="/ambulance" className="hover:text-rose-600 dark:hover:text-rose-400">🚑 জরুরি অ্যাম্বুলেন্স ডিরেক্টরি</a></li>
                      <li><a href="/gov-services" className="hover:text-rose-600 dark:hover:text-rose-400">🛂 পাসপোর্ট, এনআইডি ও বিআরটিএ</a></li>
                      <li><a href="/search?openNow=true" className="hover:text-rose-600 dark:hover:text-rose-400">🌙 রাত জাগা ঢাকা (২৪ ঘণ্টা খোলা)</a></li>
                      <li><a href="/search?category=pharmacy" className="hover:text-rose-600 dark:hover:text-rose-400">💊 ২৪/৭ ফার্মেসি অনুসন্ধান</a></li>
                      <li><a href="tel:999" className="hover:text-rose-600 dark:hover:text-rose-400 font-bold text-rose-700">🚨 জাতীয় জরুরি হেল্পলাইন ৯৯৯</a></li>
                    </ul>
                  </div>

                  {/* Col 5: Utilities & Portal Links */}
                  <div>
                    <h4 className="text-xs font-black uppercase text-amber-700 dark:text-amber-400 tracking-wider">
                      ইউটিলিটি ও পোর্টাল
                    </h4>
                    <ul className="mt-3 space-y-1.5 text-xs text-zinc-600 dark:text-zinc-400">
                      <li><a href="/electricity" className="hover:text-amber-600 dark:hover:text-amber-400">⚡ বিদ্যুৎ ও লোডশেডিং ৩-ইন-১</a></li>
                      <li><a href="/gas-water" className="hover:text-amber-600 dark:hover:text-amber-400">🚰 গ্যাস ও ওয়াসা পানি মনিটর</a></li>
                      <li><a href="/tcb-trucks" className="hover:text-amber-600 dark:hover:text-amber-400">🚚 টিসিবি সাশ্রয়ী ট্রাক সেল</a></li>
                      <li><a href="/forex" className="hover:text-amber-600 dark:hover:text-amber-400">💱 ডলার ও প্রবাসী রেমিট্যান্স</a></li>
                      <li><a href="/bajaar" className="hover:text-amber-600 dark:hover:text-amber-400">🛒 আজকের কাঁচাবাজার দরদাম</a></li>
                      <li><a href="/market-holidays" className="hover:text-amber-600 dark:hover:text-amber-400">🏪 আজ কোন মার্কেট বন্ধ?</a></li>
                      <li><a href="/weather-aqi" className="hover:text-amber-600 dark:hover:text-amber-400">🌬️ লাইভ বায়ুমান (AQI) স্কোর</a></li>
                    </ul>
                  </div>
                </div>

                {/* Sub-footer Bar */}
                <div className="mt-10 border-t border-zinc-100 dark:border-zinc-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500 dark:text-zinc-400">
                  <p>© 2026 KhujeDekho (খুঁজে দেখো). All rights reserved. Made with ❤️ for Bangladesh.</p>
                  <div className="flex items-center gap-4">
                    <a href="/add-business" className="hover:text-emerald-600 dark:hover:text-emerald-400">দোকান যোগ করুন</a>
                    <a href="/owner/dashboard" className="hover:text-emerald-600 dark:hover:text-emerald-400">মালিক পোর্টাল</a>
                    <a href="/bd-apis" className="hover:text-emerald-600 dark:hover:text-emerald-400">ওপেন এপিআই</a>
                    <a href="/brand" className="hover:text-emerald-600 dark:hover:text-emerald-400 font-bold text-emerald-700">ব্র্যান্ড কিট 🎨</a>
                  </div>
                </div>
              </div>
            </footer>
          </AuthProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
