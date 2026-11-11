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
    default: "KhujeDekho (খুঁজে দেখো) | সঠিক সময়ে সঠিক ঠিকানায়",
    template: "%s | KhujeDekho (খুঁজে দেখো)",
  },
  description:
    "KhujeDekho (খুঁজে দেখো) — লাইভ বাস রুট, মেট্রো, ট্রেন, জরুরি হাসপাতাল, মার্কেট ছুটির তালিকা ও নাগরিক সেবার নির্ভরযোগ্য রিয়েল-টাইম ডিরেক্টরি।",
  keywords: [
    "KhujeDekho",
    "খুঁজে দেখো",
    "সঠিক সময়ে সঠিক ঠিকানায়",
    "খোলা আছে রাত",
    "বন্ধ হবে",
    "লাইভ",
    "জরুরি হাসপাতাল",
    "ভোট",
    "বিদ্যুৎ",
    "শপিং মল",
    "দোকান কখন বন্ধ হবে",
    "আজ কি খোলা আছে",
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
    "নামাজের সময়সূচি ২০২৬",
    "আজকের নামাজের সময় ঢাকা",
    "প্রাইজবন্ড ড্র রেজাল্ট ১১৭তম",
    "প্রাইজবন্ড চেকার বাংলাদেশ ব্যাংক",
    "সোনার দাম আজকের bajus",
    "ডলার রেট বাংলাদেশ ব্যাংক ২০২৬",
    "লোডশেডিং শিডিউল ডেসকো ডিপিডিসি",
    "৬৪ জেলার পোস্ট কোড তালিকা",
    "বিআরটিএ ড্রাইভিং লাইসেন্স ফি",
    "অনলাইন জিডি করার নিয়ম পুলিশ",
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
      "alternateName": ["খুঁজে দেখো", "Khuje Dekho Bangladesh", "KhujeDekho BD"],
      "description": "বাংলাদেশের সঠিক সময়ে সঠিক ঠিকানায় গণপরিবহন, জরুরি সেবা ও ইউটিলিটি ডিরেক্টরি সুপার-অ্যাপ।",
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
        "ratingCount": "1840",
        "bestRating": "5",
        "worstRating": "1"
      },
      "featureList": [
        "বাংলাদেশ রেলওয়ে আন্তঃনগর ট্রেন শিডিউল ও লাইভ টিকিট প্রাপ্যতা",
        "ঢাকা সিটি লোকাল বাস ও আন্তঃজেলা বাস রুট এবং বিআরটিএ সরকারি ভাড়া চার্ট",
        "৫ ওয়াক্ত লাইভ নামাজের সময়সূচি, পরবর্তী ওয়াক্তের কাউন্টডাউন ও বঙ্গাব্দ দিনপঞ্জি",
        "বাংলাদেশ ব্যাংক ১০০ টাকার প্রাইজবন্ড ড্র রেজাল্ট ইনস্ট্যান্ট চেকার",
        "ডেসকো ও ডিপিডিসি লাইভ বিদ্যুৎ লোডশেডিং রাডার ও ফিডার অনুসন্ধান",
        "জরুরি সরকারি ও বেসরকারি হাসপাতাল, আইসিইউ বেড এবং ২৪/৭ অ্যাম্বুলেন্স হটলাইন",
        "টিসিবির ভর্তুকি মূল্যের ট্রাকের আজকের লোকেশন ও পণ্য মূল্য তালিকা",
        "বাজুস স্বর্ণের দাম এবং রিয়েল-টাইম প্রবাসী রেমিট্যান্স ও বৈদেশিক মুদ্রা দর"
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
