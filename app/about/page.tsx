import type { Metadata } from "next";
import Link from "next/link";
import { Sparkles, Compass, Bus, ShoppingCart, Hospital, ShieldCheck, ArrowLeft, Users, HeartHandshake } from "lucide-react";
import { Logo } from "@/components/Logo";

export const metadata: Metadata = {
  title: "আমাদের সম্পর্কে (About Us)",
  description:
    "KhujeDekho (খুঁজে দেখো) — বাংলাদেশের ১ নম্বর রিয়েল-টাইম গণপরিবহন, বাজার দর ও নাগরিক সেবা ডিরেক্টরি সুপার-অ্যাপ। আমাদের লক্ষ্য ও ভিশন সম্পর্কে জানুন।",
  alternates: {
    canonical: "https://khujedekho.xyz/about",
  },
  openGraph: {
    title: "আমাদের সম্পর্কে (About Us) | KhujeDekho (খুঁজে দেখো)",
    description: "KhujeDekho (খুঁজে দেখো) — বাংলাদেশের ১ নম্বর রিয়েল-টাইম গণপরিবহন, বাজার দর ও নাগরিক সেবা ডিরেক্টরি সুপার-অ্যাপ। আমাদের লক্ষ্য ও ভিশন সম্পর্কে জানুন।",
    url: "https://khujedekho.xyz/about",
    siteName: "KhujeDekho (খুঁজে দেখো)",
    locale: "bn_BD",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "আমাদের সম্পর্কে (About Us) - KhujeDekho",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "আমাদের সম্পর্কে (About Us) | KhujeDekho",
    description: "KhujeDekho (খুঁজে দেখো) — বাংলাদেশের ১ নম্বর রিয়েল-টাইম গণপরিবহন, বাজার দর ও নাগরিক সেবা ডিরেক্টরি সুপার-অ্যাপ। আমাদের লক্ষ্য ও ভিশন সম্পর্কে জানুন।",
    images: ["/opengraph-image"],
  },
};

const aboutJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "হোম (Home)", "item": "https://khujedekho.xyz" },
        { "@type": "ListItem", "position": 2, "name": "আমাদের সম্পর্কে", "item": "https://khujedekho.xyz/about" },
      ],
    },
    {
      "@type": "AboutPage",
      "name": "KhujeDekho (খুঁজে দেখো) সম্পর্কে",
      "url": "https://khujedekho.xyz/about",
      "mainEntity": { "@id": "https://khujedekho.xyz/#organization" },
    },
  ],
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 py-12 px-4 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />
      <div className="max-w-4xl mx-auto space-y-10">
        {/* Back Link */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-emerald-400 hover:text-emerald-300 transition-colors font-medium"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>হোমপেজে ফিরে যান</span>
        </Link>

        {/* Hero Section */}
        <div className="rounded-3xl bg-gradient-to-b from-zinc-900 to-zinc-950 border border-zinc-800/80 p-8 sm:p-10 space-y-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <Logo size="lg" variant="dark" asLink={false} />
            <span className="px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
              সঠিক সময়ে সঠিক ঠিকানায়
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
            বাংলাদেশের প্রতিটি নাগরিকের দৈনিক জীবনের ভরসার প্ল্যাটফর্ম।
          </h1>

          <p className="text-base sm:text-lg text-zinc-300 leading-relaxed">
            <strong className="text-white">KhujeDekho (খুঁজে দেখো)</strong> বাংলাদেশের নাগরিক ট্রানজিট ও ইউটিলিটি তথ্যের একটি অল-ইন-ওয়ান প্ল্যাটফর্ম। ঢাকা শহরের যানজট, লোকাল বাসের সঠিক ভাড়া, মেট্রোরেলের শিডিউল, ট্রেনের টিকিট, কারওয়ান বাজারের কাঁচাবাজারের আসল দরদাম এবং জরুরি হাসপাতালের তথ্য নাগরিকের হাতের মুঠোয় সহজে পৌঁছে দেওয়াই আমাদের লক্ষ্য।
          </p>
        </div>

        {/* Our Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-zinc-900/50 border border-zinc-800 p-6 space-y-3">
            <div className="h-10 w-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <Compass className="h-5 w-5" />
            </div>
            <h2 className="text-xl font-bold text-white">আমাদের লক্ষ্য (Mission)</h2>
            <p className="text-sm text-zinc-300 leading-relaxed">
              ১০ জায়গায় খোঁজাখুঁজি না করে যেন সাধারণ মানুষ, শিক্ষার্থী ও কর্মজীবীরা এক ক্লিকেই ট্রানজিট, সরকারি নোটিশ ও বাজারদরসহ সব দরকারি তথ্য মুহূর্তের মধ্যে একদম বিনামূল্যে দেখতে পারেন।
            </p>
          </div>

          <div className="rounded-2xl bg-zinc-900/50 border border-zinc-800 p-6 space-y-3">
            <div className="h-10 w-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
              <Sparkles className="h-5 w-5" />
            </div>
            <h2 className="text-xl font-bold text-white">আমাদের ভিশন (Vision)</h2>
            <p className="text-sm text-zinc-300 leading-relaxed">
              একটি স্মার্ট ও স্বয়ংক্রিয় বাংলাদেশ গড়ে তোলা, যেখানে তথ্য প্রযুক্তির সর্বোচ্চ ব্যবহারের মাধ্যমে প্রতিটি মানুষ সময় ও অর্থ বাঁচাতে পারে।
            </p>
          </div>
        </div>

        {/* Core Pillars */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2.5">
            <ShieldCheck className="h-6 w-6 text-emerald-400" />
            <span>KhujeDekho-র প্রধান সেবাসমূহ</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-xl bg-zinc-900/40 border border-zinc-800 p-5 space-y-2">
              <Bus className="h-5 w-5 text-emerald-400" />
              <h3 className="font-bold text-white text-base">স্মার্ট গণপরিবহন</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                ঢাকার লোকাল বাসের রুট, হাফ পাস ও সরকারি ভাড়া চার্ট, মেট্রোরেল (MRT-6) ট্র্যাকার এবং ট্রেনের লাইভ শিডিউল।
              </p>
            </div>

            <div className="rounded-xl bg-zinc-900/40 border border-zinc-800 p-5 space-y-2">
              <ShoppingCart className="h-5 w-5 text-amber-400" />
              <h3 className="font-bold text-white text-base">লাইভ কাঁচাবাজার ও টিসিবি</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                কারওয়ান বাজার ও শ্যামবাজারের ১১২+ পাইকারি পণ্যের লাইভ দরদাম এবং টিসিবি ভ্রাম্যমাণ ট্রাকের লোকেশন।
              </p>
            </div>

            <div className="rounded-xl bg-zinc-900/40 border border-zinc-800 p-5 space-y-2">
              <Hospital className="h-5 w-5 text-rose-400" />
              <h3 className="font-bold text-white text-base">জরুরি চিকিৎসা ও নাগরিক গাইড</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                ২৪/৭ চালু হাসপাতাল, অ্যাম্বুলেন্স হটলাইন, রক্তদাতা সন্ধান, সরকারি চাকরি ও বিশ্ববিদ্যালয় ভর্তি সার্কুলার।
              </p>
            </div>
          </div>
        </div>

        {/* Editorial Integrity & Community */}
        <div className="rounded-2xl bg-zinc-900/60 border border-zinc-800 p-6 space-y-4">
          <div className="flex items-center gap-2.5 text-emerald-400 font-bold">
            <Users className="h-5 w-5" />
            <h2 className="text-lg text-white">তথ্য যাচাই ও নির্ভুলতা</h2>
          </div>
          <p className="text-sm text-zinc-300 leading-relaxed">
            আমরা আমাদের প্ল্যাটফর্মের প্রতিটি ডাটা পয়েন্ট প্রতিদিন স্বয়ংক্রিয় অ্যালগরিদম ও ডেডিকেটেড টিম দ্বারা যাচাই করে থাকি। সরকারি গেজেট, কৃষি বিপণন অধিদপ্তর ও বিআরটিএ-এর অনুমোদিত নিয়মাবলী অনুসরণ করে তথ্য হালনাগাদ করা হয়।
          </p>
        </div>

        {/* Contact Strip */}
        <div className="rounded-2xl bg-emerald-950/20 border border-emerald-500/30 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-base font-bold text-white flex items-center gap-2 justify-center sm:justify-start">
              <HeartHandshake className="h-5 w-5 text-emerald-400" />
              <span>আমাদের সাথে যুক্ত হতে চান?</span>
            </h3>
            <p className="text-xs text-zinc-400">
              যেকোনো পরামর্শ, তথ্য সংশোধন বা অংশীদারিত্বের জন্য সরাসরি বার্তা পাঠান।
            </p>
          </div>
          <Link
            href="/contact"
            className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-zinc-950 font-bold text-sm transition-colors shadow-md"
          >
            যোগাযোগ করুন
          </Link>
        </div>
      </div>
    </main>
  );
}
