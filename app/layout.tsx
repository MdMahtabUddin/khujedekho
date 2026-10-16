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

            {/* Desktop Footer */}
            <footer className="hidden md:block border-t border-zinc-200/80 bg-white py-10 dark:border-zinc-800 dark:bg-zinc-950">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                  <div className="md:col-span-2 space-y-2">
                    <Logo size="lg" />
                    <p className="mt-2 text-xs text-zinc-600 dark:text-zinc-400 max-w-sm">
                      বাংলাদেশের মানুষের সময় বাঁচাতে স্থানীয় দোকান, মার্কেট, ফার্মেসি ও সেবাদাতাদের রিয়েল-টাইম খোলার সময় ও ছুটির তথ্য এক ক্লিকেই।
                    </p>
                    <p className="mt-4 text-xs font-semibold text-emerald-600">
                      “যাওয়ার আগে দেখে নিন।”
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold uppercase text-zinc-900 dark:text-zinc-100 tracking-wider">
                      বিভাগসমূহ
                    </h4>
                    <ul className="mt-3 space-y-1.5 text-xs text-zinc-600 dark:text-zinc-400">
                      <li><a href="/search?district=dist-dhaka" className="hover:text-emerald-600">ঢাকা (Dhaka)</a></li>
                      <li><a href="/search?district=dist-chattogram" className="hover:text-emerald-600">চট্টগ্রাম (Chattogram)</a></li>
                      <li><a href="/search?district=dist-sylhet" className="hover:text-emerald-600">সিলেট (Sylhet)</a></li>
                      <li><a href="/search?district=dist-rajshahi" className="hover:text-emerald-600">রাজশাহী (Rajshahi)</a></li>
                      <li><a href="/search?district=dist-khulna" className="hover:text-emerald-600">খুলনা (Khulna)</a></li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold uppercase text-zinc-900 dark:text-zinc-100 tracking-wider">
                      দ্রুত লিংক
                    </h4>
                    <ul className="mt-3 space-y-1.5 text-xs text-zinc-600 dark:text-zinc-400">
                      <li><a href="/search?openStatus=open" className="hover:text-emerald-600">এখন খোলা দোকানসমূহ</a></li>
                      <li><a href="/search?category=pharmacy" className="hover:text-emerald-600">২৪ ঘণ্টা ফার্মেসি</a></li>
                      <li><a href="/add-business" className="hover:text-emerald-600">নতুন দোকান যোগ করুন</a></li>
                      <li><a href="/owner/dashboard" className="hover:text-emerald-600">দোকান মালিক পোর্টাল</a></li>
                      <li><a href="/admin" className="hover:text-emerald-600">অ্যাডমিন ড্যাশবোর্ড</a></li>
                      <li><a href="/brand" className="hover:text-emerald-600 font-bold text-emerald-700 dark:text-emerald-400">লোগো ও ব্র্যান্ড কিট 🎨</a></li>
                    </ul>
                  </div>
                </div>

                <div className="mt-8 border-t border-zinc-100 pt-6 text-center text-xs text-zinc-400 dark:border-zinc-800">
                  © 2026 KhujeDekho. All rights reserved. Made with ❤️ for Bangladesh.
                </div>
              </div>
            </footer>
          </AuthProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
