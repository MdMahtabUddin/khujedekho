import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "আজকের নামাজের সময়সূচি, সেহরি-ইফতার ও বাংলা ক্যালেন্ডার ২০২৬ | KhujeDekho",
  description:
    "ঢাকা, চট্টগ্রাম, সিলেট, রাজশাহী, খুলনা, বরিশাল, রংপুর ও ময়মনসিংহ বিভাগের আজকের নামাজের সঠিক সময়সূচি (ফজর, যোহর, আসর, মাগরিব, এশা), লাইভ ওয়াক্ত কাউন্টডাউন, সেহরি ও ইফতারের সময় এবং বাংলা বঙ্গাব্দ দিনপঞ্জি।",
  keywords: [
    "আজকের নামাজের সময়সূচি",
    "ঢাকা নামাজের সময় ২০২৬",
    "ফজর যোহর আসর মাগরিব এশা সময়",
    "আজকের সেহরি ও ইফতারের সময়",
    "বাংলা ক্যালেন্ডার ১৪৩৩",
    "ইসলামিক ফাউন্ডেশন নামাজের সময়",
    "Dhaka prayer time today",
    "Bangladesh namaz time",
  ],
  alternates: {
    canonical: "https://khujedekho.xyz/prayer-times",
  },
  openGraph: {
    title: "আজকের নামাজের সময়সূচি ও বাংলা ক্যালেন্ডার | KhujeDekho",
    description:
      "বাংলাদেশের সব বিভাগের লাইভ নামাজের সময়সূচি, পরবর্তী ওয়াক্তের কাউন্টডাউন, সেহরি-ইফতারের সময় ও বঙ্গাব্দ দিনপঞ্জি।",
    url: "https://khujedekho.xyz/prayer-times",
    type: "website",
    images: [
      {
        url: "/logo-app-icon.jpg",
        width: 1200,
        height: 1200,
        alt: "KhujeDekho - আজকের নামাজের সময়সূচি",
      },
    ],
  },
};

export default function PrayerTimesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
