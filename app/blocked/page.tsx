import type { Metadata } from "next";
import Link from "next/link";
import { ShieldAlert } from "lucide-react";

export const metadata: Metadata = {
  title: "Security Check | KhujeDekho",
  robots: { index: false, follow: false },
};

export default function BlockedPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 flex items-center justify-center p-6">
      <div className="max-w-md w-full rounded-3xl border border-rose-500/30 bg-zinc-900 p-8 text-center space-y-4 shadow-2xl">
        <div className="mx-auto h-14 w-14 rounded-2xl bg-rose-500/15 border border-rose-500/30 flex items-center justify-center text-rose-400">
          <ShieldAlert className="h-7 w-7" />
        </div>
        <h1 className="text-xl font-black text-white">অস্বাভাবিক ট্রাফিক ও নিরাপত্তা ব্লক</h1>
        <p className="text-xs text-zinc-400 leading-relaxed">
          নিরাপত্তা ও DDoS/হ্যাকিং সুরক্ষার কারণে আপনার IP থেকে সাময়িকভাবে অ্যাক্সেস সীমিত করা হয়েছে (প্রথমবার ২৫ মিনিট, এবং পুনরায় অস্বাভাবিক চেষ্টা করলে ৪৫ ঘণ্টা পর্যন্ত স্বয়ংক্রিয় ব্লক কার্যকর হয়)।
        </p>
        <Link
          href="/"
          className="inline-block px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors"
        >
          হোমপেজে ফিরে যান
        </Link>
      </div>
    </main>
  );
}
