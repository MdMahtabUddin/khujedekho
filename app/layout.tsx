// app/layout.tsx
import type { Metadata, Viewport } from "next";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageContext";
import { ThemeAndLayoutProvider } from "@/components/ThemeAndLayoutContext";
import { LayoutPreferencesModal } from "@/components/LayoutPreferencesModal";
import { CivicThemeProvider } from "@/components/CivicThemeContext";
import { AuthProvider } from "@/components/AuthContext";
import { LocationProvider } from "@/components/LocationContext";
import { SectionSettingsProvider } from "@/components/SectionSettingsContext";
import { Navbar } from "@/components/Navbar";
import { ChromeGate, MainShell } from "@/components/ChromeGate";
import { MobileNav } from "@/components/MobileNav";
import { Footer } from "@/components/Footer";
import { BrandIntroPreloader } from "@/components/BrandIntroPreloader";
import { PwaInstallPrompt } from "@/components/PwaInstallPrompt";
import { PwaRegister } from "@/components/PwaRegister";
import { Analytics } from "@vercel/analytics/next";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { FloatingSponsorCard } from "@/components/SponsorAdSlots";
import MaintenanceWarningModal from "@/components/MaintenanceWarningModal";
import VisitorAndSectionGuard from "@/components/VisitorAndSectionGuard";

// Resilient font definitions compatible with all environments (offline/proxy/production)
const geistSans = { variable: "font-sans" };
const geistMono = { variable: "font-mono" };

export const metadata: Metadata = {
  metadataBase: new URL("https://khujedekho.xyz"),
  title: {
    default:
      "KhujeDekho (খুঁজে দেখো) — লাইভ ট্রানজিট, স্বর্ণের দাম ও নাগরিক সেবা",
    template: "%s | KhujeDekho",
  },
  description:
    "KhujeDekho (খুঁজে দেখো) — ঢাকা বাস রুট, মেট্রোরেল, ট্রেন, বাজুস স্বর্ণের দাম, ডলার রেট, হাসপাতাল, কাঁচাবাজার ও সরকারি সেবার লাইভ সুপার-অ্যাপ।",
  keywords: [
    "khujedekho",
    "khujdedekho",
    "khuje dekho",
    "khuze dekho",
    "KhujeDekho",
    "Khuje Dekho",
    "খুঁজে দেখো",
    "খুজে দেখো",
    "খুজেদেখো",
    "খুঁজেদেখো",
    "khujedekho.xyz",
    "khujedekho bd",
    "khujedekho bangladesh",
    "khujedekho official",
    "khujedekho app",
    "সঠিক সময়ে সঠিক ঠিকানায়",
    "আজকের স্বর্ণের দাম",
    "bajus gold price today",
    "২২ ক্যারেট স্বর্ণের দাম কত আজকে",
    "আজকের ডলারের রেট",
    "প্রবাসী রেমিট্যান্স রেট আজকের",
    "ঢাকা বাস রুট ও ভাড়া",
    "ঢাকা মেট্রোরেল সময়সূচী ও ভাড়া",
    "বাংলাদেশ রেলওয়ে ট্রেন শিডিউল",
    "সদরঘাট লঞ্চ সময়সূচী",
    "আজকের কাঁচাবাজার দরদাম",
    "টিসিবি ট্রাক সেল আজকের লোকেশন",
    "সরকারি চাকরির সার্কুলার ২০২৬",
    "সরকারি চাকরির সার্কুলার ২০২৭",
    "বিশ্ববিদ্যালয় ভর্তি সার্কুলার ২০২৬",
    "ই-পাসপোর্ট আবেদন ও ফি",
    "এনআইডি ও স্মার্ট কার্ড সেবা",
    "ভূমি ই-নামজারি ও খতিয়ান",
    "বিআরটিএ ড্রাইভিং লাইসেন্স গাইড",
    "জরুরি হাসপাতাল ও অ্যাম্বুলেন্স ঢাকা",
    "ব্লাড ব্যাংক ও রক্তদাতা ডিরেক্টরি",
    "লাইভ লোডশেডিং ও বিদ্যুৎ বিল",
    "ঢাকার মার্কেট ছুটির তালিকা",
    "বাংলাদেশ ৬৪ জেলার পোস্ট কোড",
    "আজকের নামাজের সময়সূচি ঢাকা",
    "সরকারি ছুটির তালিকা ২০২৬",
    "সরকারি ছুটির তালিকা ২০২৭",
  ],
  authors: [{ name: "KhujeDekho", url: "https://khujedekho.xyz" }],
  creator: "KhujeDekho",
  publisher: "KhujeDekho",
  applicationName: "KhujeDekho",
  category: "Civic Transit, Finance & Public Services",
  classification: "Public Transit, Gold & Forex Rates, Utilities & Emergency Civic Services",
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
  // Self-referencing canonical per route automatically resolved against metadataBase
  alternates: {
    canonical: "./",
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
    other: process.env.NEXT_PUBLIC_BING_VERIFICATION
      ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_VERIFICATION }
      : undefined,
  },
  openGraph: {
    title: "KhujeDekho (খুঁজে দেখো) - বাংলাদেশের ১ নম্বর লাইভ ট্রানজিট, বাজারদর ও নাগরিক সেবা",
    description:
      "খুঁজে দেখো (KhujeDekho) — বাস রুট, মেট্রোরেল, ট্রেন, বাজুস স্বর্ণের দাম, রেমিট্যান্স রেট, জরুরি হাসপাতাল, কাঁচাবাজার ও সরকারি সেবা এক ঠিকানায়।",
    url: "https://khujedekho.xyz",
    siteName: "KhujeDekho (খুঁজে দেখো)",
    locale: "bn_BD",
    alternateLocale: ["en_US"],
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "KhujeDekho (খুঁজে দেখো) - Bangladesh Live Civic & Utility Super-App",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "KhujeDekho (খুঁজে দেখো) - সঠিক সময়ে সঠিক ঠিকানায়",
    description:
      "খুঁজে দেখো (KhujeDekho) — বাস রুট, মেট্রোরেল, ট্রেন, বাজুস স্বর্ণের দাম, ডলার রেট, হাসপাতাল ও সরকারি সেবা।",
    images: ["/opengraph-image"],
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
      "@id": "https://khujedekho.xyz/#website",
      url: "https://khujedekho.xyz/",
      name: "KhujeDekho (খুঁজে দেখো)",
      alternateName: [
        "KhujeDekho",
        "খুঁজে দেখো",
        "khujedekho.xyz",
        "Khuje Dekho",
        "khuje dekho",
        "khujdedekho",
        "khuze dekho",
        "খুজে দেখো",
        "খুঁজেদেখো",
        "খুজেদেখো",
        "KhujeDekho Bangladesh",
        "KhujeDekho BD",
      ],
      description:
        "KhujeDekho (খুঁজে দেখো) — বাংলাদেশের গণপরিবহন, বাজুস স্বর্ণের দাম, বৈদেশিক মুদ্রা, জরুরি স্বাস্থ্যসেবা, কাঁচাবাজার ও সরকারি নাগরিক সেবার সমন্বিত ডিজিটাল প্ল্যাটফর্ম।",
      inLanguage: ["bn-BD", "en-US"],
      publisher: {
        "@id": "https://khujedekho.xyz/#organization",
      },
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: "https://khujedekho.xyz/search?q={search_term_string}",
        },
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "Organization",
      "@id": "https://khujedekho.xyz/#organization",
      name: "KhujeDekho",
      legalName: "KhujeDekho",
      alternateName: [
        "খুঁজে দেখো",
        "Khuje Dekho",
        "khujedekho.xyz",
        "খুঁজেদেখো",
      ],
      url: "https://khujedekho.xyz/",
      logo: {
        "@type": "ImageObject",
        url: "https://khujedekho.xyz/logo-app-icon.jpg",
        width: 512,
        height: 512,
      },
      image: "https://khujedekho.xyz/opengraph-image",
      description:
        "বাংলাদেশের গণপরিবহন রুট, স্বর্ণ ও মুদ্রার লাইভ বাজারদর, জরুরি হাসপাতাল ও নাগরিক সেবার উন্মুক্ত তথ্য ডিরেক্টরি।",
      areaServed: {
        "@type": "Country",
        name: "Bangladesh",
      },
      knowsAbout: [
        "BAJUS Gold & Silver Price in Bangladesh",
        "Bangladesh Foreign Exchange & Remittance Rates",
        "Dhaka Metro Rail MRT-6 Schedule & Fare",
        "Dhaka Bus Routes & BRTA Fare Chart",
        "Bangladesh Railway Intercity Train Schedule",
        "BIWTA Launch & Ferry Terminal Schedule",
        "Emergency Hospitals, ICU & Blood Banks in Bangladesh",
        "DESCO, DPDC & Polli Bidyut Load Shedding & Electricity Bill",
        "Bangladesh Government Services, e-Passport, NID & Land Mutation",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        email: "admin@khujedekho.xyz",
        contactType: "customer support",
        areaServed: "BD",
        availableLanguage: ["Bengali", "English"],
      },
    },
    {
      "@type": "WebApplication",
      "@id": "https://khujedekho.xyz/#webapp",
      name: "KhujeDekho (খুঁজে দেখো)",
      url: "https://khujedekho.xyz/",
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Android, iOS, Windows, macOS, Linux",
      inLanguage: ["bn-BD", "en-US"],
      isAccessibleForFree: true,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "BDT",
      },
      publisher: {
        "@id": "https://khujedekho.xyz/#organization",
      },
    },
    {
      "@type": "ItemList",
      "@id": "https://khujedekho.xyz/#sitenavigation",
      name: "KhujeDekho প্রধান নাগরিক সেবা নেভিগেশন",
      itemListElement: [
        { "@type": "SiteNavigationElement", position: 1, name: "আজকের স্বর্ণের দাম (BAJUS)", url: "https://khujedekho.xyz/gold" },
        { "@type": "SiteNavigationElement", position: 2, name: "ডলার ও রেমিট্যান্স রেট", url: "https://khujedekho.xyz/forex" },
        { "@type": "SiteNavigationElement", position: 3, name: "ঢাকা ও আন্তঃজেলা বাস রুট", url: "https://khujedekho.xyz/transit-buses" },
        { "@type": "SiteNavigationElement", position: 4, name: "মেট্রোরেল MRT-6 সময়সূচি", url: "https://khujedekho.xyz/transit-metro" },
        { "@type": "SiteNavigationElement", position: 5, name: "বাংলাদেশ রেলওয়ে ট্রেন শিডিউল", url: "https://khujedekho.xyz/transit-trains" },
        { "@type": "SiteNavigationElement", position: 6, name: "সদরঘাট লঞ্চ ও নৌপরিবহন", url: "https://khujedekho.xyz/transit-launches" },
        { "@type": "SiteNavigationElement", position: 7, name: "জরুরি হাসপাতাল ও আইসিইউ", url: "https://khujedekho.xyz/health_info" },
        { "@type": "SiteNavigationElement", position: 8, name: "ব্লাড ব্যাংক ও রক্তদাতা", url: "https://khujedekho.xyz/blood" },
        { "@type": "SiteNavigationElement", position: 9, name: "বিদ্যুৎ ও লাইভ লোডশেডিং", url: "https://khujedekho.xyz/electricity" },
        { "@type": "SiteNavigationElement", position: 10, name: "আজকের কাঁচাবাজার দরদাম", url: "https://khujedekho.xyz/bajaar" },
        { "@type": "SiteNavigationElement", position: 11, name: "সরকারি চাকরি সার্কুলার", url: "https://khujedekho.xyz/gov-services-jobs" },
        { "@type": "SiteNavigationElement", position: 12, name: "কাগজপত্র — সরকারি ও নাগরিক সেবা (Kagojpotro)", url: "https://khujedekho.xyz/gov_services" },
        { "@type": "SiteNavigationElement", position: 13, name: "ই-পাসপোর্ট ও এনআইডি সেবা", url: "https://khujedekho.xyz/gov-services-passport" },
        { "@type": "SiteNavigationElement", position: 14, name: "মার্কেট সাপ্তাহিক ছুটির দিন", url: "https://khujedekho.xyz/market-holidays" },
        { "@type": "SiteNavigationElement", position: 15, name: "নামাজের সময়সূচি", url: "https://khujedekho.xyz/prayer-times" },
        { "@type": "SiteNavigationElement", position: 16, name: "৬৪ জেলার পোস্ট কোড", url: "https://khujedekho.xyz/post-codes" },
        { "@type": "SiteNavigationElement", position: 17, name: "প্রতিষ্ঠান ও দোকান সার্চ", url: "https://khujedekho.xyz/search" },
        { "@type": "SiteNavigationElement", position: 18, name: "সফরনামা — যাতায়াত ও ট্রানজিট হাব (Safarnama)", url: "https://khujedekho.xyz/transit" },
        { "@type": "SiteNavigationElement", position: 19, name: "ঘুরে দেখো — দর্শনীয় স্থান ও ভ্রমণ (GhureDekho)", url: "https://khujedekho.xyz/tourist-places" },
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
    <html
      lang="bn"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased overflow-x-hidden w-full`}
    >
      <head>
        <meta name="geo.region" content="BD" />
        <meta name="geo.placename" content="Dhaka, Bangladesh" />
        <meta name="geo.position" content="23.8103;90.4125" />
        <meta name="ICBM" content="23.8103, 90.4125" />
        <meta name="rating" content="general" />
        <meta name="coverage" content="Bangladesh" />
        <meta name="distribution" content="Global" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://khujedekho.xyz" />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("kholaache_theme")||"light";var isDark=t==="dark"||(t==="system"&&window.matchMedia("(prefers-color-scheme: dark)").matches);var r=document.documentElement;if(isDark){r.classList.add("dark");r.classList.remove("light");r.style.colorScheme="dark";}else{r.classList.remove("dark");r.classList.add("light");r.style.colorScheme="light";}}catch(e){}})();`,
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
                    <BrandIntroPreloader />
                    <PwaInstallPrompt />
                    <ChromeGate>
                      <Navbar />
                    </ChromeGate>
                    <LayoutPreferencesModal />
                    <MainShell>{children}</MainShell>
                    <MaintenanceWarningModal />
                    <VisitorAndSectionGuard />
                    <FloatingSponsorCard />
                    <ChromeGate>
                      <MobileNav />
                    </ChromeGate>
                    <Analytics />
                  </SectionSettingsProvider>
                </LocationProvider>

                <ChromeGate>
                  <Footer />
                </ChromeGate>
              </AuthProvider>
            </CivicThemeProvider>
          </LanguageProvider>
        </ThemeAndLayoutProvider>
      </body>
    </html>
  );
}
