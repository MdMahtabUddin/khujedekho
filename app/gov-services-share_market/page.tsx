import React, { Suspense } from "react";
import type { Metadata } from "next";
import { GovServicesContent } from "@/components/GovServicesClient";

export const metadata: Metadata = {
  title: "শেয়ার বাজার ও ডিএসই লাইভ আপডেট | KhujeDekho",
  description: "ঢাকা স্টক এক্সচেঞ্জ (DSE) লাইভ সূচক, টপ গেইনার ও বাজার তথ্য।",
  alternates: {
    canonical: "https://khujedekho.vercel.app/gov-services-share_market",
  },
};

export default function GovServicesShareMarketPage() {
  return (
    <Suspense fallback={<div className="min-h-screen p-8 text-center text-xs text-zinc-500">লোড হচ্ছে...</div>}>
      <GovServicesContent initialTab="share_market" />
    </Suspense>
  );
}
