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
  title: "KhujeDekho (খুঁজে দেখো) | সঠিক সময়ে সঠিক ঠিকানায়",
  description:
    "বাংলাদেশের দোকান, মার্কেট, ফার্মেসি, হাসপাতাল, বিশ্ববিদ্যালয় ও অফিসের লাইভ সময়সূচি, দূরত্ব ও বাস রুট জেনে নিন। যাওয়ার আগে দেখে নিন।",
  keywords: [
    "KhujeDekho",
    "খুঁজে দেখো",
    "সঠিক সময়ে সঠিক ঠিকানায়",
    "দোকান খোলার সময়",
    "মার্কেট বন্ধের দিন",
    "Dhaka bus fare",
    "24/7 Pharmacy Dhaka",
    "Emergency hospital helpline 999",
  ],
  authors: [{ name: "KhujeDekho Team" }],
  creator: "KhujeDekho",
  publisher: "KhujeDekho",
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/logo-icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico" }
    ],
    apple: "/logo-icon.svg",
  },
  openGraph: {
    title: "KhujeDekho (খুঁজে দেখো) | সঠিক সময়ে সঠিক ঠিকানায়",
    description: "যাওয়ার আগে দেখে নিন — বাংলাদেশের সব দোকান, হাসপাতাল, প্রতিষ্ঠান ও সেবার সঠিক সময়, রুট ও রিয়েল-টাইম স্ট্যাটাস।",
    url: "https://khujedekho.com",
    siteName: "KhujeDekho",
    locale: "bn_BD",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "KhujeDekho (খুঁজে দেখো) | সঠিক সময়ে সঠিক ঠিকানায়",
    description: "যাওয়ার আগে দেখে নিন — বাংলাদেশের সব প্রতিষ্ঠানের সঠিক সময় ও যাতায়াত নির্দেশিকা।",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#059669",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased overflow-x-hidden w-full`}>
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
