import type { Metadata } from "next";
import Link from "next/link";
import { FileCheck2, AlertCircle, ArrowLeft, ShieldAlert, Scale, HelpCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "ব্যবহারের শর্তাবলী (Terms of Service)",
  description:
    "KhujeDekho (খুঁজে দেখো) ব্যবহারের সাধারণ নিয়ম ও আইনি শর্তাবলী সম্পর্কে অবগত হোন।",
  alternates: {
    canonical: "https://khujedekho.xyz/terms",
  },
  openGraph: {
    title: "ব্যবহারের শর্তাবলী (Terms of Service) | KhujeDekho (খুঁজে দেখো)",
    description: "KhujeDekho (খুঁজে দেখো) ব্যবহারের সাধারণ নিয়ম ও আইনি শর্তাবলী সম্পর্কে অবগত হোন।",
    url: "https://khujedekho.xyz/terms",
    siteName: "KhujeDekho (খুঁজে দেখো)",
    locale: "bn_BD",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "ব্যবহারের শর্তাবলী (Terms of Service) - KhujeDekho",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ব্যবহারের শর্তাবলী (Terms of Service) | KhujeDekho",
    description: "KhujeDekho (খুঁজে দেখো) ব্যবহারের সাধারণ নিয়ম ও আইনি শর্তাবলী সম্পর্কে অবগত হোন।",
    images: ["/opengraph-image"],
  },
};

export default function TermsOfServicePage() {
  const lastUpdated = "১৫ নভেম্বর ২০২৬";

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Back Link */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-emerald-400 hover:text-emerald-300 transition-colors font-medium"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>হোমপেজে ফিরে যান</span>
        </Link>

        {/* Header */}
        <div className="border-b border-zinc-800 pb-6 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
            <FileCheck2 className="h-4 w-4" />
            <span>আইনি চুক্তি ও ব্যবহারের নিয়ম</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
            ব্যবহারের শর্তাবলী (Terms of Service)
          </h1>
          <p className="text-sm text-zinc-400">
            সর্বশেষ আপডেট: <strong className="text-zinc-200">{lastUpdated}</strong>
          </p>
        </div>

        {/* Intro */}
        <div className="rounded-2xl bg-zinc-900/60 border border-zinc-800 p-6 text-sm text-zinc-300 leading-relaxed space-y-4">
          <p>
            <strong className="text-white">KhujeDekho (খুঁজে দেখো)</strong> প্ল্যাটফর্মে আপনাকে স্বাগতম। এই ওয়েবসাইটটি ব্যবহারের পূর্বে অনুগ্রহ করে এই ব্যবহারের শর্তাবলী মনোযোগ দিয়ে পড়ুন। প্ল্যাটফর্মটি ব্রাউজ করা, ব্যবহার করা বা এর সেবা গ্রহণের মাধ্যমে আপনি এই শর্তাবলী সম্পূর্ণভাবে মেনে নিচ্ছেন বলে গণ্য হবে।
          </p>
        </div>

        {/* Section 1: সেবার ধরন ও উন্মুক্ত নাগরিক তথ্য */}
        <section className="space-y-4 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 p-6">
          <h2 className="text-xl font-bold text-white flex items-center gap-2.5">
            <Scale className="h-5 w-5 text-emerald-400" />
            <span>১. সেবার ধরন ও তথ্য পরিবেশনা</span>
          </h2>
          <div className="space-y-3 text-sm text-zinc-300 leading-relaxed">
            <p>
              KhujeDekho একটি তথ্যবহুল নাগরিক সুপার-অ্যাপ নির্দেশিকা। এখানে ঢাকা ও সারা বাংলাদেশের গণপরিবহন (বাস রুট, মেট্রো, ট্রেন, লঞ্চ), সরকারি চাকরির সার্কুলার, কাঁচাবাজারের লাইভ দরদাম, হাসপাতাল ও ফার্মেসি সংক্রান্ত জরুরি জনকল্যাণমূলক তথ্য একত্রিত করে দেখানো হয়।
            </p>
            <p>
              আমরা সবসময় সরকারি গেজেট, নির্ভরযোগ্য সংবাদ মাধ্যম এবং যাচাইকৃত ওপেন ডাটা সোর্স থেকে তথ্য সংগ্রহ করি।
            </p>
          </div>
        </section>

        {/* Section 2: ডিসক্লেইমার ও নাগরিক সতর্কতা */}
        <section className="space-y-4 rounded-2xl bg-amber-950/20 border border-amber-500/30 p-6">
          <h2 className="text-xl font-bold text-amber-300 flex items-center gap-2.5">
            <AlertCircle className="h-5 w-5 text-amber-400" />
            <span>২. তথ্যের নির্ভুলতা ও জরুরি ডিসক্লেইমার (Disclaimer)</span>
          </h2>
          <div className="space-y-3 text-sm text-zinc-300 leading-relaxed">
            <p>
              <strong className="text-zinc-100">ক. ট্রানজিট ও বাজার দর পরিবর্তনশীল:</strong>
              <br />
              বাসের ভাড়া, ট্রেনের টিকিট বা কাঁচাবাজারের দাম বাজার পরিস্থিতি ও সরকারি কর্তৃপক্ষের সিদ্ধান্তের ওপর ভিত্তি করে যেকোনো সময় পরিবর্তিত হতে পারে। যেকোনো টিকিট বুকিং বা আর্থিক লেনদেনের পূর্বে অফিশিয়াল কাউন্টারে যাচাই করার পরামর্শ দেওয়া হচ্ছে।
            </p>
            <p>
              <strong className="text-rose-400 font-bold">খ. জীবনরক্ষাকারী জরুরি মুহূর্ত:</strong>
              <br />
              যেকোনো পুলিশি সহায়তা, ফায়ার সার্ভিস বা জরুরি অ্যাম্বুলেন্সের প্রয়োজনে অনতিবিলম্বে বাংলাদেশ জাতীয় জরুরি হেল্পলাইন <strong className="text-rose-400">৯৯৯</strong> এ কল করুন।
            </p>
          </div>
        </section>

        {/* Section 3: ব্যবহারকারীর আচরণ ও নিষিদ্ধ বিষয় */}
        <section className="space-y-4 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 p-6">
          <h2 className="text-xl font-bold text-white flex items-center gap-2.5">
            <ShieldAlert className="h-5 w-5 text-emerald-400" />
            <span>৩. প্ল্যাটফর্ম ব্যবহারের নিয়ম ও নিষিদ্ধ কার্যক্রম</span>
          </h2>
          <ul className="list-disc pl-5 space-y-2 text-sm text-zinc-300">
            <li>প্ল্যাটফর্মের সার্ভারে কোনো ধরনের ক্ষতিকর স্ক্রিপ্ট বা ডস (DoS/DDoS) আক্রমণ চালানো সম্পূর্ণ নিষিদ্ধ।</li>
            <li>ভুয়া তথ্য বা বিভ্রান্তিকর রিপোর্ট জমা দেওয়া যাবে না।</li>
            <li>বিজ্ঞাপনের স্থান বা কনটেন্ট অবৈধ উপায়ে হস্তক্ষেপ করা যাবে না।</li>
          </ul>
        </section>

        {/* Section 4: মেধা সম্পদ ও স্বত্বাধিকার */}
        <section className="space-y-4 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 p-6">
          <h2 className="text-xl font-bold text-white flex items-center gap-2.5">
            <HelpCircle className="h-5 w-5 text-emerald-400" />
            <span>৪. কপিরাইট ও মেধা সম্পদ স্বত্ব (Intellectual Property)</span>
          </h2>
          <p className="text-sm text-zinc-300 leading-relaxed">
            KhujeDekho-এর লোগো, ইন্টারফেস ডিজাইন, গ্রাফিক্স ও কোডবেস কপিরাইট দ্বারা সুরক্ষিত। কোনো বাণিজ্যিক উদ্দেশ্যে অনুমতি ছাড়া এগুলো হুবহু কপি বা অনুলিপি করা আইনত দণ্ডনীয়। তবে যে কেউ জনকল্যাণে তথ্য লিংক আকারে শেয়ার করতে পারবেন।
          </p>
        </section>

        {/* Section 5: পরিচালনা ও নিয়ন্ত্রণকারী আইন */}
        <section className="space-y-4 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 p-6">
          <h2 className="text-xl font-bold text-white flex items-center gap-2.5">
            <Scale className="h-5 w-5 text-emerald-400" />
            <span>৫. প্রযোজ্য আইন (Governing Law)</span>
          </h2>
          <p className="text-sm text-zinc-300 leading-relaxed">
            এই শর্তাবলী গণপ্রজাতন্ত্রী বাংলাদেশের প্রচলিত সাইবার নিরাপত্তা ও ডিজিটাল আইন অনুসারে পরিচালিত হবে।
          </p>
        </section>

        {/* Support Link */}
        <div className="pt-4 text-center text-sm text-zinc-400 border-t border-zinc-800">
          শর্তাবলী নিয়ে কোনো প্রশ্ন থাকলে আমাদের <Link href="/contact" className="text-emerald-400 underline font-semibold">সাপোর্ট সেন্টারে</Link> যোগাযোগ করুন।
        </div>
      </div>
    </main>
  );
}
