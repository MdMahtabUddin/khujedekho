import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Lock, Eye, FileText, ArrowLeft, Mail, Info } from "lucide-react";

export const metadata: Metadata = {
  title: "গোপনীয়তা নীতিমালা (Privacy Policy)",
  description:
    "KhujeDekho (খুঁজে দেখো) প্ল্যাটফর্মের গোপনীয়তা নীতিমালা, কুকিজ ও গুগল অ্যাডসেন্স ডেটা পলিসি সম্পর্কে বিস্তারিত জানুন।",
  alternates: {
    canonical: "https://khujedekho.xyz/privacy-policy",
  },
  openGraph: {
    title: "গোপনীয়তা নীতিমালা (Privacy Policy) | KhujeDekho (খুঁজে দেখো)",
    description: "KhujeDekho (খুঁজে দেখো) প্ল্যাটফর্মের গোপনীয়তা নীতিমালা, কুকিজ ও গুগল অ্যাডসেন্স ডেটা পলিসি সম্পর্কে বিস্তারিত জানুন।",
    url: "https://khujedekho.xyz/privacy-policy",
    siteName: "KhujeDekho (খুঁজে দেখো)",
    locale: "bn_BD",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "গোপনীয়তা নীতিমালা (Privacy Policy) - KhujeDekho",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "গোপনীয়তা নীতিমালা (Privacy Policy) | KhujeDekho",
    description: "KhujeDekho (খুঁজে দেখো) প্ল্যাটফর্মের গোপনীয়তা নীতিমালা, কুকিজ ও গুগল অ্যাডসেন্স ডেটা পলিসি সম্পর্কে বিস্তারিত জানুন।",
    images: ["/opengraph-image"],
  },
};

export default function PrivacyPolicyPage() {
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
            <ShieldCheck className="h-4 w-4" />
            <span>অফিসিয়াল পলিসি নির্দেশিকা</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
            গোপনীয়তা নীতিমালা (Privacy Policy)
          </h1>
          <p className="text-sm text-zinc-400">
            সর্বশেষ পরিমার্জন: <strong className="text-zinc-200">{lastUpdated}</strong> | কার্যকর তারিখ: ১৫ নভেম্বর ২০২৬
          </p>
        </div>

        {/* Intro */}
        <div className="rounded-2xl bg-zinc-900/60 border border-zinc-800 p-6 text-sm text-zinc-300 leading-relaxed space-y-4">
          <p>
            <strong className="text-white">KhujeDekho (খুঁজে দেখো)</strong> ("আমরা", "আমাদের", বা "প্ল্যাটফর্ম") ব্যবহারকারীদের তথ্যের গোপনীয়তা রক্ষায় সর্বোচ্চ শ্রদ্ধাশীল। এই গোপনীয়তা নীতিমালায় আমরা ব্যাখ্যা করছি কীভাবে আপনি আমাদের ওয়েবসাইট (<Link href="https://khujedekho.xyz" className="text-emerald-400 hover:underline">khujedekho.xyz</Link>) ব্যবহার করার সময় আপনার তথ্য সংগৃহীত, ব্যবহৃত ও সুরক্ষিত রাখা হয়।
          </p>
          <p>
            আমাদের প্ল্যাটফর্ম ব্যবহার করার মাধ্যমে আপনি এই নীতিমালার শর্তাবলীতে সম্মতি প্রদান করছেন।
          </p>
        </div>

        {/* Section 1: তথ্যের সংগ্রহ */}
        <section className="space-y-4 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 p-6">
          <h2 className="text-xl font-bold text-white flex items-center gap-2.5">
            <Lock className="h-5 w-5 text-emerald-400" />
            <span>১. আমরা কী ধরনের তথ্য সংগ্রহ করি?</span>
          </h2>
          <div className="space-y-3 text-sm text-zinc-300 leading-relaxed">
            <p>
              <strong className="text-zinc-100">ক. অ-ব্যক্তিগত ও টেকনিক্যাল তথ্য (Non-Personal Data):</strong>
              <br />
              আপনার ব্রাউজারের ধরন, অপারেটিং সিস্টেম, আইপি অ্যাড্রেস (IP Address), ভিজিট করা পেজসমূহের সময়কাল এবং সাধারণ অ্যানালিটিক্স ডেটা, যা সাইটের পারফরম্যান্স ও সার্ভার স্টেবিলিটি রক্ষায় ব্যবহৃত হয়।
            </p>
            <p>
              <strong className="text-zinc-100">খ. ব্যবহারকারীর প্রদত্ত তথ্য:</strong>
              <br />
              আপনি যদি আমাদের সাথে যোগাযোগ করেন (যেমন: সাপোর্ট ইমেইল বা ফিডব্যাক ফর্মের মাধ্যমে), তখন আপনার নাম, ইমেইল অ্যাড্রেস বা পাঠানো বার্তার তথ্য আমরা শুধু আপনার সমস্যা সমাধানের জন্যই ব্যবহার করি।
            </p>
            <p>
              <strong className="text-zinc-100">গ. লোকেশন ডেটা (Location Data):</strong>
              <br />
              কাছের হাসপাতাল, বাস স্টপেজ বা কাঁচাবাজারের দূরত্ব দেখানোর জন্য আপনার ডিভাইসের সাধারণ জিপিএস অনুমতি চাওয়া হতে পারে। এই ডেটা সম্পূর্ণ ক্লায়েন্ট-সাইডে প্রসেস হয় এবং কোনোভাবেই আমাদের সার্ভারে সংরক্ষণ বা বিক্রি করা হয় না।
            </p>
          </div>
        </section>

        {/* Section 2: Cookies & Google AdSense Compliance */}
        <section className="space-y-4 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 p-6">
          <h2 className="text-xl font-bold text-white flex items-center gap-2.5">
            <Eye className="h-5 w-5 text-emerald-400" />
            <span>২. কুকিজ (Cookies) ও গুগল অ্যাডসেন্স (Google AdSense) বিজ্ঞাপন নীতিমালা</span>
          </h2>
          <div className="space-y-3 text-sm text-zinc-300 leading-relaxed">
            <p>
              আমাদের সাইটে ব্যবহারকারীর অভিজ্ঞতা উন্নত করতে এবং মানসম্মত বিজ্ঞাপন প্রদর্শনের জন্য কুকিজ ব্যবহৃত হতে পারে:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-zinc-300">
              <li>
                <strong className="text-zinc-100">গুগল ও তৃতীয় পক্ষের ভেন্ডর (Third-Party Advertisers):</strong> গুগল সহ তৃতীয় পক্ষের বিজ্ঞাপন নেটওয়ার্ক আমাদের ওয়েবসাইটে বিজ্ঞাপন প্রদর্শনের জন্য কুকিজ (যেমন: Google DoubleClick DART কুকি) ব্যবহার করতে পারে।
              </li>
              <li>
                <strong className="text-zinc-100">বিজ্ঞাপন কাস্টমাইজেশন:</strong> DART কুকির মাধ্যমে গুগল ব্যবহারকারীর পূর্ববর্তী ব্রাউজিং হিস্ট্রির ওপর ভিত্তি করে প্রাসঙ্গিক বিজ্ঞাপন দেখাতে পারে।
              </li>
              <li>
                <strong className="text-zinc-100">কুকি নিষ্ক্রিয় করার অধিকার:</strong> আপনি চাইলে গুগল অ্যাড সেটিংস (<Link href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:underline">Google Ad Settings</Link>)-এ গিয়ে যেকোনো সময় ব্যক্তিগতকৃত বিজ্ঞাপন (Personalized Advertising) বন্ধ করতে পারেন অথবা ব্রাউজারের সেটিংস থেকে কুকিজ ক্লিয়ার করতে পারেন।
              </li>
            </ul>
          </div>
        </section>

        {/* Section 3: Google Analytics & Vercel Telemetry */}
        <section className="space-y-4 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 p-6">
          <h2 className="text-xl font-bold text-white flex items-center gap-2.5">
            <FileText className="h-5 w-5 text-emerald-400" />
            <span>৩. গুগল অ্যানালিটিক্স ও ট্রাফিক বিশ্লেষণ</span>
          </h2>
          <p className="text-sm text-zinc-300 leading-relaxed">
            আমরা আমাদের ওয়েবসাইটের কোন ফিচারগুলো নাগরিকরা বেশি ব্যবহার করছেন তা বুঝতে <strong>Google Analytics</strong> ও <strong>Vercel Analytics</strong> ব্যবহার করি। এগুলো সম্পূর্ণ বেনামী (Anonymous) পরিসংখ্যান সংগ্রহ করে। এর মাধ্যমে কোনো একক ব্যক্তিকে শনাক্ত করা যায় না।
          </p>
        </section>

        {/* Section 4: শিশুদের গোপনীয়তা (Children's Online Privacy) */}
        <section className="space-y-4 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 p-6">
          <h2 className="text-xl font-bold text-white flex items-center gap-2.5">
            <Info className="h-5 w-5 text-emerald-400" />
            <span>৪. শিশুদের তথ্যের সুরক্ষা (COPPA Compliance)</span>
          </h2>
          <p className="text-sm text-zinc-300 leading-relaxed">
            আমাদের প্ল্যাটফর্ম ১৩ বছরের কম বয়সী শিশুদের কাছ থেকে জেনেশুনে কোনো ব্যক্তিগত তথ্য সংগ্রহ করে না। যদি কোনো অভিভাবক মনে করেন তার সন্তান তথ্য প্রদান করেছে, তবে অনতিবিলম্বে আমাদের সাথে যোগাযোগ করলে আমরা তা মুছে দেব।
          </p>
        </section>

        {/* Section 5: ডেটা নিরাপত্তা ও থার্ড পার্টি শেয়ারিং */}
        <section className="space-y-4 rounded-2xl bg-zinc-900/40 border border-zinc-800/80 p-6">
          <h2 className="text-xl font-bold text-white flex items-center gap-2.5">
            <ShieldCheck className="h-5 w-5 text-emerald-400" />
            <span>৫. তথ্য নিরাপত্তা ও তৃতীয় পক্ষের সাথে তথ্যের আদান-প্রদান</span>
          </h2>
          <p className="text-sm text-zinc-300 leading-relaxed">
            আমরা কোনো ব্যবহারকারীর ব্যক্তিগত তথ্য কারো কাছে বিক্রি, লিজ বা বাণিজ্যিকভাবে হস্তান্তর করি না। দেশের প্রচলিত আইন বা আদালতের আইনি নির্দেশ ছাড়া কোনো ডেটা কারো সাথে শেয়ার করা হয় না।
          </p>
        </section>

        {/* Section 6: যোগাযোগ */}
        <section className="rounded-2xl bg-emerald-950/20 border border-emerald-500/30 p-6 space-y-3">
          <h2 className="text-lg font-bold text-emerald-300 flex items-center gap-2">
            <Mail className="h-5 w-5 text-emerald-400" />
            <span>আমাদের সাথে যোগাযোগ ও পলিসি সংক্রান্ত প্রশ্ন</span>
          </h2>
          <p className="text-sm text-zinc-300">
            এই গোপনীয়তা নীতিমালা সংক্রান্ত যেকোনো জিজ্ঞাসা, ডেটা রিমুভালের অনুরোধ বা তথ্যের জন্য আমাদের সাপোর্ট সেন্টারে যোগাযোগ করুন:
          </p>
          <div className="pt-2 text-sm text-zinc-200">
            <p>ওয়েবসাইট: <strong className="text-emerald-400">KhujeDekho (খুঁজে দেখো)</strong></p>
            <p>অফিসিয়াল ইমেইল: <a href="mailto:admin@khujedekho.xyz" className="text-emerald-400 underline font-semibold">admin@khujedekho.xyz</a></p>
            <p>জরুরি সাপোর্ট লিংক: <Link href="/contact" className="text-emerald-400 underline font-semibold">সাপোর্ট ও যোগাযোগ ফর্ম</Link></p>
          </div>
        </section>
      </div>
    </main>
  );
}
